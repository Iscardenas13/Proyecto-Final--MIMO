import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

//exportamos la pantalla de MisHabitosScreen, que muestra los hábitos del usuario y permite agregar nuevos hábitos personalizados.

export default function MisHabitosScreen({ navigation }) {
  const { habits, toggleHabitComplete, addCustomHabit, waterGlasses, waterGoal, addWaterGlass, theme } = useContext(AppContext);
  const [selectedDay, setSelectedDay] = useState(20);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSub, setNewSub] = useState('');

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleCreateHabit = () => {
    if (!newTitle.trim()) return;
    addCustomHabit(newTitle.trim(), newSub.trim());
    setNewTitle('');
    setNewSub('');
    setModalVisible(false);
  };

// Renderizamos la pantalla de MisHabitosScreen, que incluye un calendario, una lista de hábitos y un modal para agregar nuevos hábitos personalizados.

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.headerTitle, { color: theme.primary }]}>Mis hábitos</Text>

      {/* Calendario */}
      <View style={[styles.calendarCard, { backgroundColor: theme.card }]}>
        <View style={styles.calHeader}>
          <Text style={styles.calMonth}>Diciembre 2026 ›</Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Ionicons name="chevron-back" size={16} color={theme.primary} />
            <Ionicons name="chevron-forward" size={16} color={theme.primary} />
          </View>
        </View>
        <View style={styles.weekDays}>
          {['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'].map((d, idx) => (
            <Text key={idx} style={[styles.weekText, { color: theme.secondary }]}>{d}</Text>
          ))}
        </View>
        <View style={styles.daysGrid}>
          {days.map((d) => {
            const isSelected = d === selectedDay;
            const isFirst = d === 1;
            return (
              <TouchableOpacity
                key={d}
                style={[
                  styles.dayCell,
                  isSelected && styles.daySelected,
                  isFirst && styles.dayFirst,
                ]}
                onPress={() => setSelectedDay(d)}
              >
                <Text style={[styles.dayText, { color: theme.primary }, isSelected && { color: COLORS.white, fontWeight: 'bold' }]}>{d}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Lista de hábitos */}
      {habits.filter((h) => h.selected).map((habit) => (
        <View key={habit.id} style={[styles.habitCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <TouchableOpacity
            style={styles.habitMain}
            onPress={() => (habit.isWater ? navigation.navigate('TomarAgua') : toggleHabitComplete(habit.id))}
          >
            <Ionicons name={habit.icon} size={24} color={theme.primary} style={{ marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.habitTitle, { color: theme.primary }]}>{habit.title}</Text>
              <Text style={[styles.habitSub, { color: theme.secondary }]}>
                {habit.isWater ? `${waterGlasses}-${waterGoal} vasos` : habit.subtitle}
              </Text>
              {habit.isWater && (
                <TouchableOpacity style={styles.quickWaterBtn} onPress={addWaterGlass}>
                  <Ionicons name="add-circle-outline" size={16} color={theme.primary} />
                  <Text style={[styles.quickWaterText, { color: theme.primary }]}>Registrar vaso</Text>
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
                color={habit.completed ? COLORS.success : theme.secondary}
              />
            </TouchableOpacity>
          )}
        </View>
      ))}

      {/* Botón Añadir hábito */}
      <TouchableOpacity style={[styles.addHabitCard, { backgroundColor: theme.card, borderColor: theme.border }]} onPress={() => setModalVisible(true)}>
        <Text style={[styles.addHabitText, { color: theme.primary }]}>Añadir hábito</Text>
        <Ionicons name="add-circle-outline" size={24} color={theme.primary} />
      </TouchableOpacity>

      <Text style={[styles.freeDayNote, { color: theme.secondary }]}>Recuerda que tienes 1 día libre a la semana</Text>
      <PrimaryButton
        title="Usar dia libre"
        onPress={() => Alert.alert('Día libre activado', 'Tu racha está protegida por hoy. ¡Descansa!')}
        style={{ width: '60%', alignSelf: 'center', height: 40 }}
      />

      {/* Modal para nuevo hábito */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={[styles.modalCard, { backgroundColor: theme.card }]}>
            <Text style={[styles.modalTitle, { color: theme.primary }]}>Nuevo Hábito</Text>
            <TextInput
              style={[styles.modalInput, { borderColor: theme.border, color: theme.textDark }]}
              placeholder="Ej. Leer 10 páginas"
              placeholderTextColor={theme.secondary}
              value={newTitle}
              onChangeText={setNewTitle}
            />
            <TextInput
              style={[styles.modalInput, { borderColor: theme.border, color: theme.textDark }]}
              placeholder="Meta (Ej. 15 minutos)"
              placeholderTextColor={theme.secondary}
              value={newSub}
              onChangeText={setNewSub}
            />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <PrimaryButton title="Cancelar" onPress={() => setModalVisible(false)} style={{ flex: 1, backgroundColor: COLORS.secondary }} />
              <PrimaryButton title="Guardar" onPress={handleCreateHabit} style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

// Estilos para la pantalla de MisHabitosScreen.

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, paddingTop: 45 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  calendarCard: { borderRadius: 16, padding: 14, marginBottom: 14, elevation: 2 },
  calHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  calMonth: { color: '#2B8AE2', fontWeight: 'bold', fontSize: 13 },
  weekDays: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 6 },
  weekText: { fontSize: 9, fontWeight: '600' },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.28%', height: 28, justifyContent: 'center', alignItems: 'center', marginVertical: 2 },
  daySelected: { backgroundColor: COLORS.primary, borderRadius: 14 },
  dayFirst: { backgroundColor: '#D6EBFF', borderRadius: 14 },
  dayText: { fontSize: 12 },
  habitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
  },
  habitMain: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  habitTitle: { fontSize: 13, fontWeight: 'bold' },
  habitSub: { fontSize: 11 },
  quickWaterBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 4 },
  quickWaterText: { fontSize: 11, fontWeight: '600' },
  addHabitCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 14,
    borderWidth: 1,
  },
  addHabitText: { fontSize: 13, fontWeight: '600' },
  freeDayNote: { fontSize: 11, textAlign: 'center', marginBottom: 8, fontFamily: 'monospace' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 24 },
  modalCard: { borderRadius: 20, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 14, textAlign: 'center' },
  modalInput: { borderWidth: 1, borderRadius: 12, padding: 10, marginBottom: 12 },
});