import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';

const WEEK_DAYS = [
  { key: 'L', label: 'L' },
  { key: 'M', label: 'M' },
  { key: 'M2', label: 'M' },
  { key: 'J', label: 'J' },
  { key: 'V', label: 'V' },
  { key: 'S', label: 'S' },
  { key: 'D', label: 'D' },
];

const MIN_GOAL = 1;
const MAX_GOAL = 10;

// Detalle del hábito de agua: vasos del día, meta diaria y días de la semana en que aplica.
export default function TomarAguaScreen({ navigation }) {
  const { waterGlasses, waterGoal, setWaterGoal, addWaterGlass, settings, updateSettings } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);

  const selectedDays = settings.waterDays;

  const toggleDay = (key) => {
    const next = selectedDays.includes(key) ? selectedDays.filter((d) => d !== key) : [...selectedDays, key];
    updateSettings({ waterDays: next });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Mis hábitos</Text>
      <Text style={styles.subtitle}>Recuerda tomar agua</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Progreso de hoy</Text>
        <Text style={styles.cardSub}>{waterGlasses}/{waterGoal} vasos</Text>
        <View style={styles.glassesRow}>
          {Array.from({ length: waterGoal }).map((_, idx) => {
            const filled = idx < waterGlasses;
            return (
              <Ionicons
                key={idx}
                name={filled ? 'pint' : 'pint-outline'}
                size={waterGoal > 7 ? 26 : 32}
                color={filled ? '#4DA6FF' : theme.textDark}
              />
            );
          })}
        </View>
      </View>

      <TouchableOpacity style={styles.registerBtn} onPress={addWaterGlass}>
        <Text style={styles.registerText}>Registrar vaso</Text>
        <Ionicons name="add-circle-outline" size={20} color={theme.primary} />
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Escoge tu ritmo</Text>
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardLabel}>Meta diaria</Text>
          <View style={styles.counterRow}>
            <TouchableOpacity onPress={() => setWaterGoal(Math.max(MIN_GOAL, waterGoal - 1))}>
              <Ionicons name="remove-circle-outline" size={20} color={theme.primary} />
            </TouchableOpacity>
            <Text style={styles.counterVal}>{waterGoal} vasos</Text>
            <TouchableOpacity onPress={() => setWaterGoal(Math.min(MAX_GOAL, waterGoal + 1))}>
              <Ionicons name="add-circle-outline" size={20} color={theme.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.rowBetween, { marginTop: 10 }]}>
          <Text style={styles.cardLabel}>Frecuencia</Text>
          <Text style={styles.counterVal}>{selectedDays.length} días</Text>
        </View>
        <View style={styles.daysRow}>
          {WEEK_DAYS.map((d) => {
            const active = selectedDays.includes(d.key);
            return (
              <TouchableOpacity
                key={d.key}
                style={[styles.dayCircle, active && styles.dayCircleActive]}
                onPress={() => toggleDay(d.key)}
              >
                <Text style={[styles.dayText, active && { color: theme.onPrimary }]}>{d.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <Text style={styles.disclaimer}>Recuerda que es una meta personal, no una{'\n'}indicación médica</Text>

      <PrimaryButton
        title="Guardar"
        onPress={() => {
          showAlert('Guardado', 'Tu meta de hidratación ha sido actualizada.');
          navigation.goBack();
        }}
        style={{ width: '55%', alignSelf: 'center', height: 40, marginBottom: 10 }}
      />
      <PrimaryButton
        title="Volver"
        onPress={() => navigation.goBack()}
        style={{ width: '55%', alignSelf: 'center', height: 40 }}
      />
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 22, paddingTop: 48 },
    title: { fontSize: 20, fontWeight: 'bold', color: theme.primary },
    subtitle: { fontSize: 16, color: theme.primary, marginBottom: 16 },
    card: { backgroundColor: theme.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: theme.border, marginBottom: 14 },
    cardLabel: { fontSize: 12, fontWeight: '600', color: theme.primary },
    cardSub: { fontSize: 11, color: theme.secondary, marginBottom: 12 },
    glassesRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', alignItems: 'center', paddingVertical: 6, gap: 6 },
    registerBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.card,
      borderRadius: 12,
      paddingVertical: 10,
      paddingHorizontal: 20,
      alignSelf: 'center',
      borderWidth: 1,
      borderColor: theme.border,
      gap: 8,
      marginBottom: 18,
    },
    registerText: { color: theme.primary, fontSize: 12, fontWeight: '600' },
    sectionTitle: { fontSize: 12, color: theme.primary, marginBottom: 8, fontWeight: '600' },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    counterRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    counterVal: { fontSize: 12, color: theme.primary, fontWeight: '600' },
    daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
    dayCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: theme.softBg, justifyContent: 'center', alignItems: 'center' },
    dayCircleActive: { backgroundColor: theme.chipActive },
    dayText: { fontSize: 12, color: theme.primary, fontWeight: 'bold' },
    disclaimer: { fontSize: 10, color: theme.secondary, textAlign: 'center', marginVertical: 14 },
  });
