import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

//exportamos la pantalla de HabitosInicialScreen, que permite al usuario seleccionar los hábitos que desea mejorar al iniciar la aplicación.

export default function HabitosInicialScreen({ navigation }) {
  const { userName, habits, setHabits } = useContext(AppContext);

  const toggleSelect = (id) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, selected: !h.selected } : h))
    );
  };

// Renderizamos la pantalla de HabitosInicialScreen, que incluye un saludo al usuario, una lista de hábitos para seleccionar y un botón para continuar al siguiente paso.

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Bienvenido {userName}!</Text>
      <Text style={styles.subtitle}>Selecciona los habitos que quieras mejorar</Text>

      <View style={styles.grid}>
        {habits.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => toggleSelect(item.id)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={item.selected ? 'checkmark-circle-outline' : 'ellipse-outline'}
              size={20}
              color={item.selected ? COLORS.success : COLORS.primary}
              style={styles.checkIcon}
            />
            <Ionicons name={item.icon} size={32} color={COLORS.primary} />
            <Text style={styles.cardText}>{item.title === 'Moverse' ? 'Correr' : item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <PrimaryButton
        title="Empezar"
        onPress={() => navigation.replace('Main')}
        style={{ marginTop: 22, width: '65%', alignSelf: 'center' }}
      />

      <Text style={styles.footerText}>Podras personalizar tus habitos mas{'\n'}adelante...</Text>
    </ScrollView>
  );
}

// Estilos para la pantalla de HabitosInicialScreen.

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, justifyContent: 'center', padding: 26 },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.primary, textAlign: 'center' },
  subtitle: { fontSize: 12, color: COLORS.secondary, textAlign: 'center', marginTop: 6, marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 14 },
  card: {
    width: '47%',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    position: 'relative',
  },
  checkIcon: { position: 'absolute', top: 8, right: 8 },
  cardText: { color: COLORS.primary, fontSize: 12, fontWeight: '600', marginTop: 8 },
  footerText: { color: COLORS.secondary, fontSize: 11, textAlign: 'center', marginTop: 24, fontFamily: 'monospace' },
});