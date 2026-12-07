import React, { useState, useContext, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { getPeriodStats, getCurrentStreak } from '../../utils/stats';

const PERIODS = ['Semanal', 'Mensual'];
const BAR_COLORS = ['#F5B06B', '#FFE082', '#F0788C', '#FFCCAC', '#EA906C', '#C86D6D', '#FFEE58'];
const MAX_BAR_HEIGHT = 110;
const MIN_BAR_HEIGHT = 4;

// Estadísticas calculadas con el historial real: avance de hábitos, estados de ánimo del check-in y racha.
export default function EstadisticasScreen() {
  const { history, checkIns, freeDays } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);
  const [period, setPeriod] = useState('Semanal');
  const [offset, setOffset] = useState(0); // 0 = periodo actual, -1 = anterior...

  const stats = useMemo(
    () => getPeriodStats({ period, offset, history, checkIns }),
    [period, offset, history, checkIns]
  );
  const streak = getCurrentStreak(history, freeDays);

  const changePeriod = (next) => {
    setPeriod(next);
    setOffset(0);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Estadísticas</Text>

      <View style={styles.toggleRow}>
        {PERIODS.map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.toggleBtn, period === p && styles.toggleBtnActive]}
            onPress={() => changePeriod(p)}
          >
            <Text style={styles.toggleText}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.dateRow}>
        <TouchableOpacity onPress={() => setOffset(offset - 1)} hitSlop={8}>
          <Ionicons name="chevron-back" size={18} color={theme.primary} />
        </TouchableOpacity>
        <Text style={styles.dateText}>{stats.label}</Text>
        <TouchableOpacity onPress={() => setOffset(offset + 1)} disabled={offset >= 0} hitSlop={8}>
          <Ionicons name="chevron-forward" size={18} color={offset >= 0 ? theme.border : theme.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.chartHeader}>
          <Text style={styles.percentText}>{stats.percent}%</Text>
          <Text style={styles.habitsCount}>
            <Text style={{ fontWeight: 'bold' }}>{stats.completed} de {stats.total}</Text> hábitos
          </Text>
        </View>
        <View style={styles.barsRow}>
          {stats.bars.map((bar, i) => (
            <View key={`${bar.label}-${i}`} style={styles.barCol}>
              <View
                style={[
                  styles.bar,
                  {
                    height: Math.max(MIN_BAR_HEIGHT, bar.percent * MAX_BAR_HEIGHT),
                    backgroundColor: BAR_COLORS[i % BAR_COLORS.length],
                  },
                ]}
              />
              <Text style={styles.barDay}>{bar.label}</Text>
            </View>
          ))}
        </View>
        {stats.total === 0 && <Text style={styles.emptyText}>Aún no hay registros en este periodo.</Text>}
      </View>

      <Text style={styles.sectionLabel}>Así te has sentido</Text>
      <View style={styles.card}>
        <View style={styles.moodsRow}>
          {stats.moodCounts.map((m) => (
            <View key={m.emoji} style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24 }}>{m.emoji}</Text>
              <Text style={styles.moodNum}>{m.count}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionLabel}>Logro</Text>
      <View style={styles.card}>
        <View style={styles.streakRow}>
          <Ionicons name="flame" size={64} color={streak > 0 ? '#FF6B35' : theme.border} />
          <Text style={styles.streakText}>
            {streak > 0 ? (
              <>
                Racha de <Text style={{ fontWeight: 'bold' }}>{streak}</Text> {streak === 1 ? 'día' : 'días'}
                {'\n'}siguiendo tus{'\n'}hábitos
              </>
            ) : (
              <>Aún no tienes racha.{'\n'}¡Completa todos tus{'\n'}hábitos hoy!</>
            )}
          </Text>
        </View>
        <Text style={styles.restNote}>Recuerda que puedes tomar un día de{'\n'}descanso a la semana</Text>
      </View>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 22, paddingTop: 48 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 14, color: theme.primary },
    toggleRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
    toggleBtn: { flex: 1, backgroundColor: theme.card, borderColor: theme.border, borderRadius: 10, paddingVertical: 8, alignItems: 'center', borderWidth: 1 },
    toggleBtnActive: { backgroundColor: theme.primaryLight, borderColor: theme.primary },
    toggleText: { fontSize: 13, fontWeight: '600', color: theme.primary },
    dateRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
    dateText: { fontSize: 12, color: theme.primary, minWidth: 90, textAlign: 'center' },
    card: { backgroundColor: theme.card, borderColor: theme.border, borderRadius: 14, padding: 14, borderWidth: 1, marginBottom: 14 },
    chartHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    percentText: { fontSize: 11, fontWeight: 'bold', color: theme.primary },
    habitsCount: { fontSize: 11, color: theme.secondary },
    barsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: 130 },
    barCol: { alignItems: 'center' },
    bar: { width: 20, borderRadius: 4, marginBottom: 6 },
    barDay: { fontSize: 12, color: theme.primary },
    emptyText: { fontSize: 11, color: theme.secondary, textAlign: 'center', marginTop: 8 },
    sectionLabel: { fontSize: 12, marginBottom: 6, color: theme.secondary },
    moodsRow: { flexDirection: 'row', justifyContent: 'space-around' },
    moodNum: { fontSize: 13, marginTop: 4, fontWeight: '600', color: theme.primary },
    streakRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginVertical: 8 },
    streakText: { fontSize: 16, color: theme.primary },
    restNote: { fontSize: 11, textAlign: 'center', marginTop: 8, color: theme.secondary },
  });
