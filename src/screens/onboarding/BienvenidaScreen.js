import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MimoAvatar, MimoInput, PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';

const PET_OPTIONS = [
  { type: 'Criatura Mimo', icon: 'leaf-outline' },
  { type: 'Perrito', icon: 'paw-outline' },
];

// Primer paso del onboarding: el usuario elige a su compañero y le pone nombre.
export default function BienvenidaScreen({ navigation }) {
  const { petType, setPetType, petName, setPetName } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);

  const handleContinue = () => {
    if (!petName.trim()) {
      showAlert('Falta el nombre', 'Ponle un nombre a tu compañero para continuar.');
      return;
    }
    navigation.navigate('HabitosInicial');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>MIMO</Text>
        <Text style={styles.tagline}>TU COMPAÑERO DIARIO</Text>
      </View>

      <View style={styles.progressRow}>
        <View style={[styles.progressBar, styles.progressActive]} />
        <View style={styles.progressBar} />
      </View>

      <MimoAvatar size={140} />
      <Text style={styles.greeting}>Hola, ¿nos cuidamos juntos?</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Elige a tu compañero</Text>
        <View style={styles.choiceRow}>
          {PET_OPTIONS.map((option) => {
            const selected = petType === option.type;
            return (
              <TouchableOpacity
                key={option.type}
                style={[styles.choiceBtn, selected && styles.choiceBtnSelected]}
                onPress={() => setPetType(option.type)}
              >
                <Ionicons name={option.icon} size={16} color={theme.primary} />
                <Text style={styles.choiceText}>{option.type}</Text>
                {selected && <Ionicons name="checkmark-circle" size={16} color={theme.primary} style={{ marginLeft: 4 }} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <MimoInput label="¿Cómo se llama?" placeholder="Mimo" value={petName} onChangeText={setPetName} rightIcon="pencil-outline" />

      <PrimaryButton title="Continuar" icon="arrow-forward" onPress={handleContinue} style={{ marginTop: 22 }} />

      <Text style={styles.footerNote}>Podrás cambiar su apariencia más adelante</Text>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 26, justifyContent: 'space-between' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 },
    brand: { fontSize: 22, fontWeight: 'bold', color: theme.primary },
    tagline: { fontSize: 9, color: theme.secondary, fontWeight: '600' },
    progressRow: { flexDirection: 'row', gap: 8, marginVertical: 14 },
    progressBar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: theme.primaryLight },
    progressActive: { backgroundColor: theme.primary },
    greeting: { fontSize: 14, fontWeight: '600', color: theme.primary, textAlign: 'center', marginVertical: 14 },
    section: { marginBottom: 14 },
    label: { color: theme.primary, fontSize: 13, fontWeight: '600', marginBottom: 8, marginLeft: 6 },
    choiceRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
    choiceBtn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.card,
      borderRadius: 14,
      paddingVertical: 12,
      paddingHorizontal: 10,
      borderWidth: 1,
      borderColor: theme.border,
      gap: 6,
    },
    choiceBtnSelected: { backgroundColor: theme.selectedBg, borderColor: theme.primary },
    choiceText: { color: theme.primary, fontSize: 12, fontWeight: '600' },
    footerNote: { color: theme.primary, fontSize: 11, textAlign: 'center', marginTop: 18 },
  });
