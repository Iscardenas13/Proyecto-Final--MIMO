import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

//exportamos la pantalla de TomarAguaScreen, que permite al usuario registrar su consumo de agua y establecer metas diarias de hidratación.

export default function TomarAguaScreen({ navigation }) {
  const { waterGlasses, waterGoal, setWaterGoal, addWaterGlass, theme } = useContext(AppContext);
  const [selectedDays, setSelectedDays] = useState(['L', 'M', 'M2', 'J', 'V', 'S']);

  const weekDays = [
    { key: 'L', label: 'L' },
    { key: 'M', label: 'M' },
    { key: 'M2', label: 'M' },
    { key: 'J', label: 'J' },
    { key: 'V', label: 'V' },
    { key: 'S', label: 'S' },
    { key: 'D', label: 'D' },
  ];

  const toggleDay = (key) => {
    setSelectedDays((prev) =>
      prev.includes(key) ? prev.filter((d) => d !== key) : [...prev, key]
    );
  };

// Renderizamos la pantalla de TomarAguaScreen, que incluye el progreso de vasos de agua, la meta diaria y la frecuencia de días seleccionados para el consumo de agua.

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={styles.title}>Mis hábitos</Text>
      <Text style={styles.subtitle}>Recuerda tomar agua</Text>

      {/* Progreso de vasos */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Progreso de hoy</Text>
        <Text style={styles.cardSub}>{waterGlasses}-{waterGoal} vasos</Text>

        <View style={styles.glassesRow}>
          {Array.from({ length: waterGoal }).map((_, idx) => {
            const filled = idx < waterGlasses;
            return (
              <Ionicons
                key={idx}
                name={filled ? 'pint' : 'pint-outline'}
                size={32}
                color={filled ? '#4DA6FF' : COLORS.textDark}
              />
            );
          })}
        </View>
      </View>

      <TouchableOpacity style={styles.registerBtn} onPress={addWaterGlass}>
        <Text style={styles.registerText}>Registrar vaso</Text>
        <Ionicons name="add-circle-outline" size={20} color={COLORS.primary} />
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Escoge tu ritmo</Text>

      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardLabel}>Meta diaria</Text>
          <View style={styles.counterRow}>
            <TouchableOpacity onPress={() => setWaterGoal(Math.max(1, waterGoal - 1))}>
              <Ionicons name="remove-circle-outline" size={20} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.counterVal}>{waterGoal} vasos</Text>
            <TouchableOpacity onPress={() => setWaterGoal(Math.min(10, waterGoal + 1))}>
              <Ionicons name="add-circle-outline" size={20} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.rowBetween, { marginTop: 10 }]}>
          <Text style={styles.cardLabel}>Frecuencia</Text>
          <Text style={styles.counterVal}>{selectedDays.length} días</Text>
        </View>

        <View style={styles.daysRow}>
          {weekDays.map((d) => {
            const active = selectedDays.includes(d.key);
            return (
              <TouchableOpacity
                key={d.key}
                style={[styles.dayCircle, active && styles.dayCircleActive]}
                onPress={() => toggleDay(d.key)}
              >
                <Text style={[styles.dayText, active && { color: COLORS.white }]}>{d.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <Text style={styles.disclaimer}>
        Recuerda que es una meta personal, no una{'\n'}indicación médica
      </Text>

      <PrimaryButton
        title="Guardar"
        onPress={() => {
          Alert.alert('Guardado', 'Tu meta de hidratación ha sido actualizada.');
          navigation.goBack();
        }}
        style={{ width: '55%', alignSelf: 'center', height: 40, marginBottom: 10 }}
      />

      <PrimaryButton
        title="Omitir por hoy"
        onPress={() => navigation.goBack()}
        style={{ width: '55%', alignSelf: 'center', height: 40, backgroundColor: COLORS.primary }}
      />
    </ScrollView>
  );
}

// Estilos para la pantalla de TomarAguaScreen.

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, padding: 22, paddingTop: 48 },
  title: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary },
  subtitle: { fontSize: 16, color: COLORS.primary, marginBottom: 16 },
  card: { backgroundColor: COLORS.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 14 },
  cardLabel: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  cardSub: { fontSize: 11, color: COLORS.secondary, marginBottom: 12 },
  glassesRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingVertical: 6 },
  registerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
    marginBottom: 18,
  },
  registerText: { color: COLORS.primary, fontSize: 12, fontWeight: '600' },
  sectionTitle: { fontSize: 12, color: COLORS.primary, marginBottom: 8, fontWeight: '600' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  counterVal: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  dayCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#EFE9F5', justifyContent: 'center', alignItems: 'center' },
  dayCircleActive: { backgroundColor: '#B59AD1' },
  dayText: { fontSize: 12, color: COLORS.primary, fontWeight: 'bold' },
  disclaimer: { fontSize: 10, color: COLORS.secondary, textAlign: 'center', marginVertical: 14, fontFamily: 'monospace' },
});