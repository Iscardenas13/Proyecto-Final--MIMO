import React, { useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

import InicioScreen from '../screens/auth/InicioScreen';
import RegistroScreen from '../screens/auth/RegistroScreen';
import RecuperarUnoScreen from '../screens/auth/RecuperarUnoScreen';
import RecuperarDosScreen from '../screens/auth/RecuperarDosScreen';
import RecuperarTresScreen from '../screens/auth/RecuperarTresScreen';

import BienvenidaScreen from '../screens/onboarding/BienvenidaScreen';
import HabitosInicialScreen from '../screens/onboarding/HabitosInicialScreen';

import LobbyScreen from '../screens/main/LobbyScreen';
import MisHabitosScreen from '../screens/main/MisHabitosScreen';
import TomarAguaScreen from '../screens/main/TomarAguaScreen';

import CheckInScreen from '../screens/checkin/CheckInScreen';
import CheckInDosScreen from '../screens/checkin/CheckInDosScreen';

import MimoEspacioScreen from '../screens/space/MimoEspacioScreen';
import PersonalizarScreen from '../screens/space/PersonalizarScreen';
import TiendaScreen from '../screens/space/TiendaScreen';

import EstadisticasScreen from '../screens/extra/EstadisticasScreen';
import ConfiguracionScreen from '../screens/extra/ConfiguracionScreen';

// Navegación de la app: un Stack con las pantallas de acceso, onboarding y flujos secundarios,
// y un Bottom Tab con las 4 secciones principales (Inicio, Hábitos, Estadísticas y Configuración).
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Pestañas principales, con el color del tema actual.
function MainTabs() {
  const { theme } = useContext(AppContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: theme.tabBar, height: 64, paddingBottom: 8, paddingTop: 6 },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textDark,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
        tabBarIcon: ({ color, focused }) => {
          let icon = 'home-outline';
          if (route.name === 'InicioTab') icon = focused ? 'home' : 'home-outline';
          if (route.name === 'HabitosTab') icon = focused ? 'checkmark-circle' : 'checkmark-circle-outline';
          if (route.name === 'EstadisticasTab') icon = focused ? 'stats-chart' : 'stats-chart-outline';
          if (route.name === 'ConfiguracionTab') icon = focused ? 'settings' : 'settings-outline';
          return <Ionicons name={icon} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="InicioTab" component={LobbyScreen} options={{ title: 'Inicio' }} />
      <Tab.Screen name="HabitosTab" component={MisHabitosScreen} options={{ title: 'Hábitos' }} />
      <Tab.Screen name="EstadisticasTab" component={EstadisticasScreen} options={{ title: 'Estadísticas' }} />
      <Tab.Screen name="ConfiguracionTab" component={ConfiguracionScreen} options={{ title: 'Configuración' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { hydrated, theme, darkMode } = useContext(AppContext);

  // Mientras se carga lo guardado en el dispositivo se muestra un indicador.
  if (!hydrated) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.background }}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  // El fondo de la navegación sigue al tema para evitar destellos blancos en modo oscuro.
  const base = darkMode ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    colors: { ...base.colors, background: theme.background, card: theme.tabBar, primary: theme.primary, text: theme.textDark, border: theme.border },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Inicio" component={InicioScreen} />
        <Stack.Screen name="Registro" component={RegistroScreen} />
        <Stack.Screen name="RecuperarUno" component={RecuperarUnoScreen} />
        <Stack.Screen name="RecuperarDos" component={RecuperarDosScreen} />
        <Stack.Screen name="RecuperarTres" component={RecuperarTresScreen} />

        <Stack.Screen name="Bienvenida" component={BienvenidaScreen} />
        <Stack.Screen name="HabitosInicial" component={HabitosInicialScreen} />

        <Stack.Screen name="Main" component={MainTabs} />

        <Stack.Screen name="TomarAgua" component={TomarAguaScreen} />
        <Stack.Screen name="CheckIn" component={CheckInScreen} />
        <Stack.Screen name="CheckInDos" component={CheckInDosScreen} />
        <Stack.Screen name="MimoEspacio" component={MimoEspacioScreen} />
        <Stack.Screen name="Personalizar" component={PersonalizarScreen} />
        <Stack.Screen name="Tienda" component={TiendaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}