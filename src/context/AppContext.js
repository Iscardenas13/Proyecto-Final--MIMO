import React, { createContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LIGHT_COLORS, DARK_COLORS } from '../theme/colors';
import { DEFAULT_HABITS } from '../data/defaultHabits';
import { CATEGORY_ACCESSORIES, findItem } from '../data/catalog';
import { todayKey, startOfWeek, dateKey } from '../utils/dates';
import {
  XP_PER_LEVEL,
  HABIT_COINS,
  HABIT_XP,
  WATER_GLASS_COINS,
  CHECKIN_COINS,
  CHECKIN_XP,
  PET_INTERACTION_XP,
  MAX_REWARDED_PET_INTERACTIONS,
  DAILY_REWARD_COINS,
  DAILY_REWARD_XP,
} from '../constants/rewards';

export const AppContext = createContext();

const STORAGE_KEY = '@mimo_state_v1';

// ---------------------------------------------------------------------------
// Estado inicial y funciones puras (no dependen de React)
// ---------------------------------------------------------------------------

const createDailyState = () => ({
  date: todayKey(),
  waterGlasses: 0,
  waterRewardedUpTo: 0, // vasos del día por los que ya se dieron monedas
  dailyRewardClaimed: false,
  petInteractions: 0,
});

const createInitialState = () => ({
  account: null, // { name, email, password } - cuenta local de este dispositivo
  onboardingDone: false,
  userName: '',
  userEmail: '',
  petType: 'Perrito',
  petName: 'Mimo',
  coins: 1000,
  xp: 0,
  level: 1,
  darkMode: false,
  purchasedItems: ['acc_0', 'dec_0'],
  equippedAccessories: ['acc_0'],
  equippedDecors: ['dec_0'],
  waterGoal: 6,
  habits: DEFAULT_HABITS,
  checkIns: [],
  history: {}, // { 'AAAA-MM-DD': { completed, total } }
  freeDays: [], // fechas en que se usó el día libre
  settings: {
    habitReminders: true,
    summaryEnabled: true,
    summaryHour: 21,
    waterDays: ['L', 'M', 'M2', 'J', 'V', 'S'], // días en que aplica la meta de agua
  },
  daily: createDailyState(),
});

// Si cambió el día, reinicia lo que es diario (hábitos, agua, recompensa) y conserva el historial.
const applyDailyReset = (state) => {
  if (state.daily.date === todayKey()) return state;
  return {
    ...state,
    habits: state.habits.map((h) => ({ ...h, completed: false, rewarded: false })),
    daily: createDailyState(),
  };
};

// Suma monedas/XP y sube de nivel cuando el XP llega a XP_PER_LEVEL.
const grant = (state, coins = 0, xpAmount = 0) => {
  let xp = state.xp + xpAmount;
  let level = state.level;
  while (xp >= XP_PER_LEVEL) {
    xp -= XP_PER_LEVEL;
    level += 1;
  }
  return { coins: state.coins + coins, xp, level };
};

// Marca el hábito de agua como cumplido (solo la primera vez en el día da recompensa).
const completeWaterHabit = (state) => {
  const water = state.habits.find((h) => h.isWater);
  if (!water || water.completed) return state;
  const reward = water.rewarded ? {} : grant(state, HABIT_COINS, HABIT_XP);
  return {
    ...state,
    ...reward,
    habits: state.habits.map((h) => (h.isWater ? { ...h, completed: true, rewarded: true } : h)),
  };
};

// Equipa un accesorio reemplazando solo el que ocupa la misma zona (slot).
const equipAccessory = (equipped, id) => {
  if (equipped.includes(id)) return equipped.filter((item) => item !== id);
  const target = findItem(id);
  const kept = equipped.filter((existingId) => {
    const existing = findItem(existingId);
    return !target?.slot || existing?.slot !== target.slot;
  });
  return [...kept, id];
};

const isValidSavedState = (saved) => saved && typeof saved === 'object' && Array.isArray(saved.habits);

// ---------------------------------------------------------------------------
// Proveedor
// ---------------------------------------------------------------------------

export const AppProvider = ({ children }) => {
  const [state, setState] = useState(createInitialState);
  const [hydrated, setHydrated] = useState(false);

  // Actualiza el estado con un objeto parcial o con una función (prev) => parcial.
  const patch = (change) =>
    setState((prev) => ({ ...prev, ...(typeof change === 'function' ? change(prev) : change) }));

  // Carga lo guardado en el dispositivo al abrir la app.
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const saved = JSON.parse(raw);
        if (!isValidSavedState(saved)) return;
        const base = createInitialState();
        setState(
          applyDailyReset({
            ...base,
            ...saved,
            settings: { ...base.settings, ...saved.settings },
            daily: { ...base.daily, ...saved.daily },
          })
        );
      })
      .catch(() => {})
      .finally(() => active && setHydrated(true));
    return () => {
      active = false;
    };
  }, []);

  // Guarda cada cambio.
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, hydrated]);

  // Si la app queda abierta y cambia el día, reinicia lo diario.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (status) => {
      if (status === 'active') setState((prev) => applyDailyReset(prev));
    });
    return () => subscription.remove();
  }, []);

  // Registra en el historial cuántos hábitos se completaron hoy (alimenta calendario, estadísticas y racha).
  useEffect(() => {
    if (!hydrated) return;
    setState((prev) => {
      const active = prev.habits.filter((h) => h.selected);
      const entry = { completed: active.filter((h) => h.completed).length, total: active.length };
      const current = prev.history[prev.daily.date];
      if (current && current.completed === entry.completed && current.total === entry.total) return prev;
      return { ...prev, history: { ...prev.history, [prev.daily.date]: entry } };
    });
  }, [state.habits, state.daily.date, hydrated]);

  const theme = state.darkMode ? DARK_COLORS : LIGHT_COLORS;

  // ----- Cuenta y sesión (cuenta local guardada en el dispositivo) -----

  const registerAccount = ({ name, email, password }) => {
    if (state.account) return { ok: false, reason: 'exists' };
    setState({
      ...createInitialState(),
      darkMode: state.darkMode,
      account: { name, email: email.toLowerCase(), password },
      userName: name,
      userEmail: email,
    });
    return { ok: true };
  };

  const login = (email, password) => {
    const { account } = state;
    if (!account) return { ok: false, reason: 'noAccount' };
    if (account.email !== email.trim().toLowerCase() || account.password !== password) {
      return { ok: false, reason: 'invalid' };
    }
    return { ok: true, onboardingDone: state.onboardingDone };
  };

  // Recuperación simulada: genera un código de 6 dígitos que la pantalla muestra (no hay servidor de correo).
  const requestRecovery = (email) => {
    if (!state.account || state.account.email !== email.trim().toLowerCase()) return { ok: false };
    return { ok: true, code: String(Math.floor(100000 + Math.random() * 900000)) };
  };

  const resetPassword = (newPassword) => {
    if (!state.account) return;
    patch({ account: { ...state.account, password: newPassword } });
  };

  const completeOnboarding = () => patch({ onboardingDone: true });

  // Borra la cuenta y todo el progreso del dispositivo.
  const resetAll = () => {
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    setState(createInitialState());
  };

  // Datos del usuario en formato JSON (sin contraseña).
  const exportData = () =>
    JSON.stringify(
      {
        perfil: { nombre: state.userName, correo: state.userEmail, mascota: state.petName, tipo: state.petType },
        progreso: { nivel: state.level, xp: state.xp, monedas: state.coins },
        habitos: state.habits,
        historial: state.history,
        checkIns: state.checkIns,
        diasLibres: state.freeDays,
        compras: state.purchasedItems,
      },
      null,
      2
    );

  // ----- Perfil, tema y ajustes -----

  const setPetType = (petType) => patch({ petType });
  const setPetName = (petName) => patch({ petName });
  const setDarkMode = (darkMode) => patch({ darkMode });
  const updateSettings = (change) => patch((prev) => ({ settings: { ...prev.settings, ...change } }));

  // ----- Hábitos -----

  const toggleHabitSelected = (id) =>
    patch((prev) => ({ habits: prev.habits.map((h) => (h.id === id ? { ...h, selected: !h.selected } : h)) }));

  const addCustomHabit = (title, subtitle) =>
    patch((prev) => ({
      habits: [
        ...prev.habits,
        {
          id: Date.now().toString(),
          title,
          subtitle: subtitle || 'Meta diaria',
          icon: 'star-outline',
          completed: false,
          rewarded: false,
          selected: true,
        },
      ],
    }));

  // La recompensa se da solo la primera vez que se completa el hábito en el día.
  const toggleHabitComplete = (id) =>
    setState((prev) => {
      const habit = prev.habits.find((h) => h.id === id);
      if (!habit) return prev;
      const nextCompleted = !habit.completed;
      const reward = nextCompleted && !habit.rewarded ? grant(prev, HABIT_COINS, HABIT_XP) : {};
      const daily = habit.isWater
        ? { ...prev.daily, waterGlasses: nextCompleted ? prev.waterGoal : 0 }
        : prev.daily;
      return {
        ...prev,
        ...reward,
        daily,
        habits: prev.habits.map((h) =>
          h.id === id ? { ...h, completed: nextCompleted, rewarded: h.rewarded || nextCompleted } : h
        ),
      };
    });

  // ----- Agua -----

  const addWaterGlass = () =>
    setState((prev) => {
      const { waterGlasses, waterRewardedUpTo } = prev.daily;
      if (waterGlasses >= prev.waterGoal) return prev;
      const next = waterGlasses + 1;
      let updated = { ...prev, daily: { ...prev.daily, waterGlasses: next } };
      if (next > waterRewardedUpTo) {
        updated = {
          ...updated,
          ...grant(updated, WATER_GLASS_COINS, 0),
          daily: { ...updated.daily, waterRewardedUpTo: next },
        };
      }
      return next >= prev.waterGoal ? completeWaterHabit(updated) : updated;
    });

  const setWaterGoal = (goal) =>
    setState((prev) => {
      const waterGlasses = Math.min(prev.daily.waterGlasses, goal);
      const updated = { ...prev, waterGoal: goal, daily: { ...prev.daily, waterGlasses } };
      return waterGlasses >= goal ? completeWaterHabit(updated) : updated;
    });

  // ----- Día libre (1 por semana, protege la racha) -----

  const activateFreeDay = () => {
    const weekStart = dateKey(startOfWeek(new Date()));
    if (state.freeDays.some((key) => key >= weekStart)) return { ok: false };
    patch({ freeDays: [...state.freeDays, todayKey()] });
    return { ok: true };
  };

  // ----- Check-in -----

  // Las monedas y XP del check-in se dan solo en el primero del día.
  const addCheckIn = ({ mood, energy, selectedTags, notes }) => {
    const key = todayKey();
    const rewarded = !state.checkIns.some((c) => c.dateKey === key);
    setState((prev) => ({
      ...prev,
      ...(rewarded ? grant(prev, CHECKIN_COINS, CHECKIN_XP) : {}),
      checkIns: [...prev.checkIns, { date: new Date().toISOString(), dateKey: key, mood, energy, selectedTags, notes }],
    }));
    return { rewarded };
  };

  // ----- Mascota -----

  // Da XP por interactuar, con un tope diario para evitar abusos.
  const interactWithPet = () => {
    const rewarded = state.daily.petInteractions < MAX_REWARDED_PET_INTERACTIONS;
    setState((prev) => {
      if (prev.daily.petInteractions >= MAX_REWARDED_PET_INTERACTIONS) return prev;
      return {
        ...prev,
        ...grant(prev, 0, PET_INTERACTION_XP),
        daily: { ...prev.daily, petInteractions: prev.daily.petInteractions + 1 },
      };
    });
    return { rewarded };
  };

  const claimDailyReward = () => {
    const active = state.habits.filter((h) => h.selected);
    const allDone = active.length > 0 && active.every((h) => h.completed);
    if (state.daily.dailyRewardClaimed || !allDone) return { ok: false };
    setState((prev) => ({
      ...prev,
      ...grant(prev, DAILY_REWARD_COINS, DAILY_REWARD_XP),
      daily: { ...prev.daily, dailyRewardClaimed: true },
    }));
    return { ok: true };
  };

  // ----- Tienda y closet -----

  const toggleAccessory = (id) =>
    patch((prev) => ({ equippedAccessories: equipAccessory(prev.equippedAccessories, id) }));

  const toggleDecor = (id) =>
    patch((prev) => ({
      equippedDecors: prev.equippedDecors.includes(id)
        ? prev.equippedDecors.filter((item) => item !== id)
        : [...prev.equippedDecors, id],
    }));

  // Compra un artículo y lo equipa automáticamente.
  const buyItem = (item) => {
    if (state.purchasedItems.includes(item.id)) return { ok: false, reason: 'owned' };
    if (state.coins < item.price) return { ok: false, reason: 'funds' };
    setState((prev) => ({
      ...prev,
      coins: prev.coins - item.price,
      purchasedItems: [...prev.purchasedItems, item.id],
      equippedAccessories:
        item.category === CATEGORY_ACCESSORIES
          ? equipAccessory(prev.equippedAccessories, item.id)
          : prev.equippedAccessories,
      equippedDecors:
        item.category === CATEGORY_ACCESSORIES || prev.equippedDecors.includes(item.id)
          ? prev.equippedDecors
          : [...prev.equippedDecors, item.id],
    }));
    return { ok: true };
  };

  return (
    <AppContext.Provider
      value={{
        hydrated,
        theme,
        // cuenta
        userName: state.userName,
        userEmail: state.userEmail,
        onboardingDone: state.onboardingDone,
        registerAccount,
        login,
        requestRecovery,
        resetPassword,
        completeOnboarding,
        resetAll,
        exportData,
        // mascota y progreso
        petType: state.petType,
        setPetType,
        petName: state.petName,
        setPetName,
        coins: state.coins,
        xp: state.xp,
        level: state.level,
        interactWithPet,
        dailyRewardClaimed: state.daily.dailyRewardClaimed,
        claimDailyReward,
        // ajustes
        darkMode: state.darkMode,
        setDarkMode,
        settings: state.settings,
        updateSettings,
        // tienda
        purchasedItems: state.purchasedItems,
        equippedAccessories: state.equippedAccessories,
        toggleAccessory,
        equippedDecors: state.equippedDecors,
        toggleDecor,
        buyItem,
        // hábitos
        habits: state.habits,
        toggleHabitComplete,
        toggleHabitSelected,
        addCustomHabit,
        waterGlasses: state.daily.waterGlasses,
        waterGoal: state.waterGoal,
        setWaterGoal,
        addWaterGlass,
        freeDays: state.freeDays,
        activateFreeDay,
        // registros
        checkIns: state.checkIns,
        addCheckIn,
        history: state.history,
        today: state.daily.date,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
