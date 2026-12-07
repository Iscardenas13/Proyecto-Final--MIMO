import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { MOODS, MOOD_TAGS } from '../../constants/moods';

const ENERGY_LEVELS = [
  { id: 0, icon: 'battery-dead', color: '#E74C3C' },
  { id: 1, icon: 'battery-half', color: '#F1C40F' },
  { id: 2, icon: 'battery-full', color: '#2ECC71' },
];

// Primer paso del check-in: ánimo, energía, etiquetas y notas del día.
export default function CheckInScreen({ navigation }) {
  const { addCheckIn } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);
  const [mood, setMood] = useState(4);
  const [energy, setEnergy] = useState(2);
  const [selectedTags, setSelectedTags] = useState(['Calmado']);
  const [notes, setNotes] = useState('');

  const toggleTag = (tag) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const handleSave = () => {
    const { rewarded } = addCheckIn({ mood, energy, selectedTags, notes: notes.trim() });
    navigation.navigate('CheckInDos', { energy, rewarded });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Check-In</Text>
      <Text style={styles.subtitle}>¿Cómo te sientes hoy?</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Ánimo</Text>
        <View style={styles.moodRow}>
          {MOODS.map((emoji, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.moodBtn, mood === idx && styles.moodSelected]}
              onPress={() => setMood(idx)}
            >
              <Text style={styles.emoji}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Energía</Text>
        <View style={styles.energyRow}>
          {ENERGY_LEVELS.map((level) => (
            <TouchableOpacity
              key={level.id}
              style={[styles.energyBtn, energy === level.id && styles.energySelected]}
              onPress={() => setEnergy(level.id)}
            >
              <Ionicons name={level.icon} size={36} color={level.color} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>¿Cómo te sientes?</Text>
        <View style={styles.tagsGrid}>
          {MOOD_TAGS.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <TouchableOpacity key={tag} style={[styles.tagBtn, active && styles.tagActive]} onPress={() => toggleTag(tag)}>
                <Text style={[styles.tagText, active && { color: theme.onPrimary }]}>{tag}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <Text style={styles.cardLabel}>Descríbelo con tus palabras</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={4}
        placeholder="Escribe aquí cómo fue tu día..."
        placeholderTextColor={theme.secondary}
        value={notes}
        onChangeText={setNotes}
      />

      <PrimaryButton title="Guardar" onPress={handleSave} style={{ width: '55%', alignSelf: 'center', marginTop: 18, height: 42 }} />
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 22, paddingTop: 48 },
    title: { fontSize: 20, fontWeight: 'bold', color: theme.primary },
    subtitle: { fontSize: 16, color: theme.primary, marginBottom: 16 },
    card: { backgroundColor: theme.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: theme.border, marginBottom: 14 },
    cardLabel: { fontSize: 12, color: theme.primary, fontWeight: '600', marginBottom: 10 },
    moodRow: { flexDirection: 'row', justifyContent: 'space-between' },
    moodBtn: { padding: 4, borderRadius: 20 },
    moodSelected: { backgroundColor: theme.selectedBg, transform: [{ scale: 1.15 }] },
    emoji: { fontSize: 26 },
    energyRow: { flexDirection: 'row', justifyContent: 'space-around' },
    energyBtn: { padding: 6, borderRadius: 12 },
    energySelected: { backgroundColor: theme.softBg, borderWidth: 1, borderColor: theme.primary },
    tagsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
    tagBtn: { width: '31%', borderWidth: 1, borderColor: theme.border, borderRadius: 10, paddingVertical: 8, alignItems: 'center', backgroundColor: theme.card },
    tagActive: { backgroundColor: theme.primary, borderColor: theme.primary },
    tagText: { fontSize: 11, color: theme.primary, fontWeight: '500' },
    textArea: { backgroundColor: theme.card, borderRadius: 14, borderWidth: 1, borderColor: theme.border, padding: 12, height: 90, textAlignVertical: 'top', color: theme.textDark },
  });
