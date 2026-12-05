import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

export default function CheckInScreen({ navigation }) {
  const { setCheckIns, setCoins, setXp, theme } = useContext(AppContext);
  const [mood, setMood] = useState(4);
  const [energy, setEnergy] = useState(2); // 0: baja, 1: media, 2: alta
  const [selectedTags, setSelectedTags] = useState(['Calmado']);
  const [notes, setNotes] = useState('');

  const moods = ['😡', '😭', '☹️', '😐', '🙂', '😄'];
  const tags = ['Cansado', 'Agotado', 'Calmado', 'Feliz', 'Triste', 'Hambriento'];

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = () => {
    setCheckIns((prev) => [...prev, { date: new Date().toISOString(), mood, energy, selectedTags, notes }]);
    setCoins((c) => c + 20);
    setXp((x) => x + 15);
    navigation.navigate('CheckInDos', { energy });
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={styles.title}>Check-In</Text>
      <Text style={styles.subtitle}>¿Cómo te sientes hoy?</Text>

      {/* Ánimo */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Ánimo</Text>
        <View style={styles.moodRow}>
          {moods.map((emoji, idx) => (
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

      {/* Energía */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Energía</Text>
        <View style={styles.energyRow}>
          {[
            { id: 0, icon: 'battery-dead', color: '#E74C3C' },
            { id: 1, icon: 'battery-half', color: '#F1C40F' },
            { id: 2, icon: 'battery-full', color: '#2ECC71' },
          ].map((bat) => (
            <TouchableOpacity
              key={bat.id}
              style={[styles.energyBtn, energy === bat.id && styles.energySelected]}
              onPress={() => setEnergy(bat.id)}
            >
              <Ionicons name={bat.icon} size={36} color={bat.color} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Etiquetas */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>¿Cómo te sientes?</Text>
        <View style={styles.tagsGrid}>
          {tags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <TouchableOpacity
                key={tag}
                style={[styles.tagBtn, active && styles.tagActive]}
                onPress={() => toggleTag(tag)}
              >
                <Text style={[styles.tagText, active && { color: COLORS.white }]}>{tag}</Text>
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
        placeholderTextColor={COLORS.secondary}
        value={notes}
        onChangeText={setNotes}
      />

      <PrimaryButton title="Guardar" onPress={handleSave} style={{ width: '55%', alignSelf: 'center', marginTop: 18, height: 42 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, padding: 22, paddingTop: 48 },
  title: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary },
  subtitle: { fontSize: 16, color: COLORS.primary, marginBottom: 16 },
  card: { backgroundColor: COLORS.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 14 },
  cardLabel: { fontSize: 12, color: COLORS.primary, fontWeight: '600', marginBottom: 10 },
  moodRow: { flexDirection: 'row', justifyContent: 'space-between' },
  moodBtn: { padding: 4, borderRadius: 20 },
  moodSelected: { backgroundColor: '#E5D8F2', transform: [{ scale: 1.15 }] },
  emoji: { fontSize: 26 },
  energyRow: { flexDirection: 'row', justifyContent: 'space-around' },
  energyBtn: { padding: 6, borderRadius: 12 },
  energySelected: { backgroundColor: '#F3EBF9', borderWidth: 1, borderColor: COLORS.primary },
  tagsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
  tagBtn: { width: '31%', borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingVertical: 8, alignItems: 'center', backgroundColor: COLORS.card },
  tagActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  tagText: { fontSize: 11, color: COLORS.primary, fontWeight: '500' },
  textArea: { backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, padding: 12, height: 90, textAlignVertical: 'top', color: COLORS.textDark },
});