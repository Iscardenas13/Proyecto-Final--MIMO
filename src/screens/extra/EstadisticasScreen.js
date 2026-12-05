import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../../context/AppContext';

//exportamos la pantalla de EstadisticasScreen, que muestra estadísticas sobre los hábitos del usuario, incluyendo un gráfico de barras, el estado de ánimo y logros.

export default function EstadisticasScreen() {
  const { theme } = useContext(AppContext);
  const [period, setPeriod] = useState('Semanal');

    // Datos de ejemplo para la gráfica de barras y el estado de ánimo del usuario.

  const bars = [
    { day: 'L', height: 110, color: '#F5B06B' },
    { day: 'M', height: 95, color: '#FFE082' },
    { day: 'M', height: 80, color: '#F0788C' },
    { day: 'J', height: 100, color: '#FFCCAC' },
    { day: 'V', height: 60, color: '#EA906C' },
    { day: 'S', height: 110, color: '#C86D6D' },
    { day: 'D', height: 75, color: '#FFEE58' },
  ];

  // Datos de ejemplo para el estado de ánimo del usuario durante la semana.

  const moodCounts = [
    { emoji: '😐', count: 3 },
    { emoji: '😄', count: 5 },
    { emoji: '☹️', count: 2 },
    { emoji: '😑', count: 3 },
    { emoji: '🙂', count: 4 },
    { emoji: '😭', count: 0 },
  ];

  // Renderizamos la pantalla de EstadisticasScreen, que incluye un título, botones para cambiar el período de visualización, un gráfico de barras, el estado de ánimo y logros del usuario

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.primary }]}>Estadísticas</Text>

      <View style={styles.toggleRow}>
        {['Semanal', 'Mensual'].map((p) => (
          <TouchableOpacity
            key={p}
            style={[
              styles.toggleBtn,
              { backgroundColor: theme.card, borderColor: theme.border },
              period === p && { backgroundColor: theme.primaryLight, borderColor: theme.primary },
            ]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.toggleText, { color: theme.primary }]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.dateRow}>
        <Ionicons name="chevron-back" size={16} color={theme.primary} />
        <Text style={[styles.dateText, { color: theme.primary }]}>1 - 7 Nov</Text>
        <Ionicons name="chevron-forward" size={16} color={theme.primary} />
      </View>

      {/* Gráfica de barras */}
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.chartHeader}>
          <Text style={[styles.percentText, { color: theme.primary }]}>83%</Text>
          <Text style={[styles.habitsCount, { color: theme.secondary }]}>
            <Text style={{ fontWeight: 'bold' }}>10 de 12</Text> Hábitos
          </Text>
        </View>
        <View style={styles.barsRow}>
          {bars.map((b, i) => (
            <View key={i} style={styles.barCol}>
              <View style={[styles.bar, { height: b.height, backgroundColor: b.color }]} />
              <Text style={[styles.barDay, { color: theme.primary }]}>{b.day}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: theme.secondary }]}>Así te has sentido</Text>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.moodsRow}>
          {moodCounts.map((m, idx) => (
            <View key={idx} style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24 }}>{m.emoji}</Text>
              <Text style={[styles.moodNum, { color: theme.primary }]}>{m.count}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: theme.secondary }]}>Logro</Text>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.streakRow}>
          <Ionicons name="flame" size={64} color="#FF6B35" />
          <Text style={[styles.streakText, { color: theme.primary }]}>
            Racha de <Text style={{ fontWeight: 'bold' }}>5</Text> Días{'\n'}siguiendo tus{'\n'}hábitos
          </Text>
        </View>
        <Text style={[styles.restNote, { color: theme.secondary }]}>
          Recuerda que puedes tomar un día de{'\n'}descanso a la semana
        </Text>
      </View>
    </ScrollView>
  );
}

// Estilos para la pantalla de EstadisticasScreen.

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 22, paddingTop: 48 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 14 },
  toggleRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  toggleBtn: { flex: 1, borderRadius: 10, paddingVertical: 8, alignItems: 'center', borderWidth: 1 },
  toggleText: { fontSize: 13, fontWeight: '600' },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  dateText: { fontSize: 11 },
  card: { borderRadius: 14, padding: 14, borderWidth: 1, marginBottom: 14 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  percentText: { fontSize: 11, fontWeight: 'bold' },
  habitsCount: { fontSize: 11 },
  barsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: 130 },
  barCol: { alignItems: 'center' },
  bar: { width: 20, borderRadius: 4, marginBottom: 6 },
  barDay: { fontSize: 12 },
  sectionLabel: { fontSize: 12, marginBottom: 6 },
  moodsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  moodNum: { fontSize: 13, marginTop: 4, fontWeight: '600' },
  streakRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginVertical: 8 },
  streakText: { fontSize: 16 },
  restNote: { fontSize: 11, textAlign: 'center', marginTop: 8 },
});