import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';
import { MONTH_NAMES, dateKey, daysInMonth } from '../../utils/dates';

const WEEK_DAYS = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];

// Lista de hábitos del día, calendario del mes con el avance de cada día y alta de hábitos personalizados.
export default function MisHabitosScreen({ navigation }) {
  const {
    habits, toggleHabitComplete, addCustomHabit,
    waterGlasses, waterGoal, addWaterGlass,
    history, freeDays, today, activateFreeDay,
  } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);

  const now = new Date();
  const [viewMonth, setViewMonth] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const [selectedKey, setSelectedKey] = useState(today);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSub, setNewSub] = useState('');

  const { year, month } = viewMonth;
  const leadingBlanks = new Date(year, month, 1).getDay();
  const monthDays = Array.from({ length: daysInMonth(year, month) }, (_, i) => i + 1);

  const changeMonth = (delta) => {
    const next = new Date(year, month + delta, 1);
    setViewMonth({ year: next.getFullYear(), month: next.getMonth() });
  };

  const handleCreateHabit = () => {
    if (!newTitle.trim()) {
      showAlert('Falta el nombre', 'Escribe cómo se llama tu nuevo hábito.');
      return;
    }
    addCustomHabit(newTitle.trim(), newSub.trim());
    setNewTitle('');
    setNewSub('');
    setModalVisible(false);
  };

  const handleFreeDay = () => {
    const { ok } = activateFreeDay();
    if (ok) showAlert('Día libre activado', 'Tu racha está protegida por hoy. ¡Descansa!');
    else showAlert('Ya usaste tu día libre', 'Solo tienes 1 día libre a la semana. Podrás usar otro la próxima semana.');
  };

  const isToday = selectedKey === today;
  const selectedEntry = history[selectedKey];
  const selectedSummary = selectedEntry
    ? `${selectedEntry.completed} de ${selectedEntry.total} hábitos completados`
    : selectedKey > today
    ? 'Este día aún no llega.'
    : 'No hay registro de este día.';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerTitle}>Mis hábitos</Text>

      {/* Calendario del mes */}
      <View style={styles.calendarCard}>
        <View style={styles.calHeader}>
          <Text style={styles.calMonth}>{MONTH_NAMES[month]} {year}</Text>
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <TouchableOpacity onPress={() => changeMonth(-1)} hitSlop={8}>
              <Ionicons name="chevron-back" size={18} color={theme.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => changeMonth(1)} hitSlop={8}>
              <Ionicons name="chevron-forward" size={18} color={theme.primary} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.weekDays}>
          {WEEK_DAYS.map((d) => (
            <Text key={d} style={styles.weekText}>{d}</Text>
          ))}
        </View>
        <View style={styles.daysGrid}>
          {Array.from({ length: leadingBlanks }).map((_, i) => (
            <View key={`blank-${i}`} style={styles.dayCell} />
          ))}
          {monthDays.map((d) => {
            const key = dateKey(new Date(year, month, d));
            const entry = history[key];
            const isSelected = key === selectedKey;
            const isTodayCell = key === today;
            const completedAll = entry && entry.total > 0 && entry.completed === entry.total;
            const isFreeDay = freeDays.includes(key);
            return (
              <TouchableOpacity key={key} style={styles.dayCell} onPress={() => setSelectedKey(key)}>
                <View style={[styles.dayCircle, isTodayCell && styles.dayToday, isSelected && styles.daySelected]}>
                  <Text style={[styles.dayText, isSelected && styles.daySelectedText]}>{d}</Text>
                </View>
                {(completedAll || isFreeDay) && (
                  <View style={[styles.dot, { backgroundColor: isFreeDay && !completedAll ? theme.info : theme.success }]} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {isToday ? (
        habits.filter((h) => h.selected).map((habit) => (
          <View key={habit.id} style={styles.habitCard}>
            <TouchableOpacity
              style={styles.habitMain}
              onPress={() => (habit.isWater ? navigation.navigate('TomarAgua') : toggleHabitComplete(habit.id))}
            >
              <Ionicons name={habit.icon} size={24} color={theme.primary} style={{ marginRight: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.habitTitle}>{habit.title}</Text>
                <Text style={styles.habitSub}>
                  {habit.isWater ? `${waterGlasses}/${waterGoal} vasos` : habit.subtitle}
                </Text>
                {habit.isWater && (
                  <TouchableOpacity style={styles.quickWaterBtn} onPress={addWaterGlass}>
                    <Ionicons name="add-circle-outline" size={16} color={theme.primary} />
                    <Text style={styles.quickWaterText}>Registrar vaso</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
            {habit.isWater ? (
              <TouchableOpacity onPress={() => navigation.navigate('TomarAgua')}>
                <Ionicons name="chevron-forward" size={20} color={theme.primary} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => toggleHabitComplete(habit.id)}>
                <Ionicons
                  name={habit.completed ? 'checkmark-circle' : 'ellipse-outline'}
                  size={26}
                  color={habit.completed ? theme.success : theme.secondary}
                />
              </TouchableOpacity>
            )}
          </View>
        ))
      ) : (
        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>{selectedSummary}</Text>
          <TouchableOpacity onPress={() => setSelectedKey(today)}>
            <Text style={styles.summaryLink}>Volver a hoy</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity style={styles.addHabitCard} onPress={() => setModalVisible(true)}>
        <Text style={styles.addHabitText}>Añadir hábito</Text>
        <Ionicons name="add-circle-outline" size={24} color={theme.primary} />
      </TouchableOpacity>

      <Text style={styles.freeDayNote}>Recuerda que tienes 1 día libre a la semana</Text>
      <PrimaryButton title="Usar día libre" onPress={handleFreeDay} style={{ width: '60%', alignSelf: 'center', height: 40 }} />

      {/* Ventana para crear un hábito nuevo */}
      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Nuevo hábito</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Ej. Leer 10 páginas"
              placeholderTextColor={theme.secondary}
              value={newTitle}
              onChangeText={setNewTitle}
            />
            <TextInput
              style={styles.modalInput}
              placeholder="Meta (Ej. 15 minutos)"
              placeholderTextColor={theme.secondary}
              value={newSub}
              onChangeText={setNewSub}
            />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <PrimaryButton title="Cancelar" onPress={() => setModalVisible(false)} style={{ flex: 1, backgroundColor: theme.secondary }} />
              <PrimaryButton title="Guardar" onPress={handleCreateHabit} style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 20, paddingTop: 45 },
    headerTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, color: theme.primary },
    calendarCard: { backgroundColor: theme.card, borderRadius: 16, padding: 14, marginBottom: 14, elevation: 2 },
    calHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
    calMonth: { color: theme.info, fontWeight: 'bold', fontSize: 13 },
    weekDays: { flexDirection: 'row', marginBottom: 6 },
    weekText: { width: '14.28%', textAlign: 'center', fontSize: 9, fontWeight: '600', color: theme.secondary },
    daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    dayCell: { width: '14.28%', height: 34, justifyContent: 'center', alignItems: 'center' },
    dayCircle: { width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center' },
    dayToday: { backgroundColor: theme.softBg, borderWidth: 1, borderColor: theme.info },
    daySelected: { backgroundColor: theme.primary, borderWidth: 0 },
    dayText: { fontSize: 12, color: theme.primary },
    daySelectedText: { color: theme.onPrimary, fontWeight: 'bold' },
    dot: { width: 5, height: 5, borderRadius: 3, marginTop: 1 },
    habitCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.card,
      borderColor: theme.border,
      borderRadius: 14,
      padding: 12,
      marginBottom: 10,
      borderWidth: 1,
    },
    habitMain: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    habitTitle: { fontSize: 13, fontWeight: 'bold', color: theme.primary },
    habitSub: { fontSize: 11, color: theme.secondary },
    quickWaterBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 4 },
    quickWaterText: { fontSize: 11, fontWeight: '600', color: theme.primary },
    summaryCard: {
      backgroundColor: theme.card,
      borderColor: theme.border,
      borderWidth: 1,
      borderRadius: 14,
      padding: 16,
      marginBottom: 10,
      alignItems: 'center',
      gap: 8,
    },
    summaryText: { fontSize: 13, color: theme.primary, fontWeight: '600' },
    summaryLink: { fontSize: 12, color: theme.info, textDecorationLine: 'underline' },
    addHabitCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: theme.card,
      borderColor: theme.border,
      borderRadius: 14,
      paddingHorizontal: 16,
      paddingVertical: 10,
      marginBottom: 14,
      borderWidth: 1,
    },
    addHabitText: { fontSize: 13, fontWeight: '600', color: theme.primary },
    freeDayNote: { fontSize: 11, textAlign: 'center', marginBottom: 8, color: theme.secondary },
    modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 24 },
    modalCard: { backgroundColor: theme.card, borderRadius: 20, padding: 20 },
    modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 14, textAlign: 'center', color: theme.primary },
    modalInput: { borderColor: theme.border, color: theme.textDark, borderWidth: 1, borderRadius: 12, padding: 10, marginBottom: 12 },
  });
