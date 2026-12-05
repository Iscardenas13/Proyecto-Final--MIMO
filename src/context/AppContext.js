import React, { createContext, useState } from 'react';
import { LIGHT_COLORS, DARK_COLORS } from '../theme/colors';

export const AppContext = createContext();

export const CATALOG_ITEMS = [
  // Accesorios (slot define la zona para combinar Cabeza + Ojos + Cuello + Extras sin que se tapen)
  { id: 'acc_0', category: 'Accesorios', slot: 'ear', name: 'Moño Lila', price: 120, icon: 'ribbon-outline' },
  { id: 'acc_1', category: 'Accesorios', slot: 'eyes', name: 'Lentes Cool', price: 150, icon: 'glasses-outline' },
  { id: 'acc_6', category: 'Accesorios', slot: 'eyes', name: 'Lentes Corazón', price: 170, icon: 'heart-circle-outline' },
  { id: 'acc_7', category: 'Accesorios', slot: 'head', name: 'Gorra Sport', price: 160, icon: 'baseball-outline' },
  { id: 'acc_9', category: 'Accesorios', slot: 'head', name: 'Sombrero', price: 220, icon: 'happy-outline' },
  { id: 'acc_4', category: 'Accesorios', slot: 'head', name: 'Corona Real', price: 250, icon: 'trophy-outline' },
  { id: 'acc_10', category: 'Accesorios', slot: 'head', name: 'Audífonos', price: 240, icon: 'headset-outline' },
  { id: 'acc_3', category: 'Accesorios', slot: 'neck', name: 'Collar Corazón', price: 180, icon: 'heart-outline' },
  { id: 'acc_8', category: 'Accesorios', slot: 'neck', name: 'Corbata', price: 190, icon: 'shirt-outline' },
  { id: 'acc_2', category: 'Accesorios', slot: 'extra', name: 'Estrella', price: 200, icon: 'star-outline' },
  { id: 'acc_5', category: 'Accesorios', slot: 'extra', name: 'Brillos', price: 300, icon: 'sparkles-outline' },

  // Decoración
  { id: 'dec_0', category: 'Decoracion', name: 'Maceta Flor', price: 100, icon: 'flower-outline' },
  { id: 'dec_1', category: 'Decoracion', name: 'Camita Suave', price: 220, icon: 'bed-outline' },
  { id: 'dec_2', category: 'Decoracion', name: 'Lámpara Luna', price: 190, icon: 'moon-outline' },
  { id: 'dec_3', category: 'Decoracion', name: 'Planta Zen', price: 140, icon: 'leaf-outline' },
  { id: 'dec_4', category: 'Decoracion', name: 'Cojín Nube', price: 160, icon: 'cloud-outline' },
  { id: 'dec_5', category: 'Decoracion', name: 'Cuadro Arte', price: 210, icon: 'image-outline' },
];

export const AppProvider = ({ children }) => {
  const [userName, setUserName] = useState('Pancracio');
  const [userEmail, setUserEmail] = useState('nombre.apellido@email.com');
  const [petType, setPetType] = useState('Perrito');
  const [petName, setPetName] = useState('Mimo');
  const [coins, setCoins] = useState(1000);
  const [xp, setXp] = useState(40);
  const [level, setLevel] = useState(1);
  const [dailyRewardClaimed, setDailyRewardClaimed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [purchasedItems, setPurchasedItems] = useState(['acc_0', 'dec_0']);
  const [equippedAccessories, setEquippedAccessories] = useState(['acc_0']);
  const [equippedDecors, setEquippedDecors] = useState(['dec_0']);

  const theme = darkMode ? DARK_COLORS : LIGHT_COLORS;

  const [waterGlasses, setWaterGlasses] = useState(3);
  const [waterGoal, setWaterGoal] = useState(6);

  const [habits, setHabits] = useState([
    { id: '1', title: 'Tomar agua', subtitle: '3-7 vasos', icon: 'water-outline', completed: false, selected: true, isWater: true },
    { id: '2', title: 'Moverse', subtitle: '15-20 minutos', icon: 'walk-outline', completed: true, selected: true },
    { id: '3', title: 'Respirar', subtitle: '1-2 minutos', icon: 'leaf-outline', completed: true, selected: true },
    { id: '4', title: 'Dormir mejor', subtitle: '7-8 horas', icon: 'moon-outline', completed: false, selected: false },
    { id: '5', title: 'Estudiar', subtitle: '30 minutos', icon: 'book-outline', completed: false, selected: true },
    { id: '6', title: 'Descansar', subtitle: '15 minutos', icon: 'battery-charging-outline', completed: false, selected: false },
  ]);

  const [checkIns, setCheckIns] = useState([]);

  const toggleAccessory = (id) => {
    const targetItem = CATALOG_ITEMS.find((i) => i.id === id);
    setEquippedAccessories((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      // Si ocupa la misma zona (ej. dos sombreros o dos lentes), reemplaza solo el de esa zona
      const filtered = prev.filter((existingId) => {
        const existingItem = CATALOG_ITEMS.find((i) => i.id === existingId);
        return !targetItem?.slot || existingItem?.slot !== targetItem.slot;
      });
      return [...filtered, id];
    });
  };

  const toggleDecor = (id) => {
    setEquippedDecors((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buyItem = (item) => {
    if (purchasedItems.includes(item.id)) return { ok: false, reason: 'owned' };
    if (coins < item.price) return { ok: false, reason: 'funds' };
    setCoins((c) => c - item.price);
    setPurchasedItems((prev) => [...prev, item.id]);
    if (item.category === 'Accesorios') {
      toggleAccessory(item.id);
    } else {
      setEquippedDecors((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
    }
    return { ok: true };
  };

 const toggleHabitComplete = (id) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          const nextState = !h.completed;
          if (h.isWater) {
            setWaterGlasses(nextState ? waterGoal : 0);
          }
          if (nextState) {
            setCoins((c) => c + 15);
            setXp((x) => x + 20);
          }
          return { ...h, completed: nextState };
        }
        return h;
      })
    );
  };

  const addWaterGlass = () => {
    setWaterGlasses((prevGlasses) => {
      const next = prevGlasses < waterGoal ? prevGlasses + 1 : waterGoal;
      if (prevGlasses < waterGoal) {
        setCoins((c) => c + 10);
      }
      if (next >= waterGoal) {
        setHabits((prev) =>
          prev.map((h) => {
            if (h.isWater && !h.completed) {
              setXp((x) => x + 20);
              return { ...h, completed: true };
            }
            return h;
          })
        );
      }
      return next;
    });
  };

  const addCustomHabit = (title, subtitle) => {
    setHabits((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title,
        subtitle: subtitle || 'Meta diaria',
        icon: 'star-outline',
        completed: false,
        selected: true,
      },
    ]);
  };

  const claimDailyReward = () => {
    if (dailyRewardClaimed) return;
    setDailyRewardClaimed(true);
    setCoins((c) => c + 50);
    setXp((prevXp) => {
      const nextXp = prevXp + 50;
      if (nextXp >= 100) {
        setLevel((l) => l + 1);
        return nextXp - 100;
      }
      return nextXp;
    });
  };

  return (
    <AppContext.Provider
      value={{
        userName, setUserName,
        userEmail, setUserEmail,
        petType, setPetType,
        petName, setPetName,
        coins, setCoins,
        xp, setXp,
        level, setLevel,
        dailyRewardClaimed, claimDailyReward,
        darkMode, setDarkMode,
        theme,
        purchasedItems,
        equippedAccessories, toggleAccessory,
        equippedDecors, toggleDecor,
        buyItem,
        waterGlasses, setWaterGlasses,
        waterGoal, setWaterGoal,
        addWaterGlass,
        habits, setHabits,
        toggleHabitComplete,
        addCustomHabit,
        checkIns, setCheckIns,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};