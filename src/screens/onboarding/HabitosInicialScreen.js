import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';

// Segundo paso del onboarding: el usuario elige los hábitos que quiere mejorar.
export default function HabitosInicialScreen({ navigation }) {
  const { userName, habits, toggleHabitSelected, completeOnboarding } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);

  const handleStart = () => {
    if (!habits.some((h) => h.selected)) {
      showAlert('Elige al menos un hábito', 'Selecciona un hábito para empezar tu rutina.');
      return;
    }
    completeOnboarding();
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>¡Bienvenido, {userName}!</Text>
      <Text style={styles.subtitle}>Selecciona los hábitos que quieras mejorar</Text>

      <View style={styles.grid}>
        {habits.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => toggleHabitSelected(item.id)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={item.selected ? 'checkmark-circle-outline' : 'ellipse-outline'}
              size={20}
              color={item.selected ? theme.success : theme.primary}
              style={styles.checkIcon}
            />
            <Ionicons name={item.icon} size={32} color={theme.primary} />
            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <PrimaryButton title="Empezar" onPress={handleStart} style={{ marginTop: 22, width: '65%', alignSelf: 'center' }} />

      <Text style={styles.footerText}>Podrás personalizar tus hábitos más{'\n'}adelante...</Text>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, justifyContent: 'center', padding: 26 },
    title: { fontSize: 22, fontWeight: 'bold', color: theme.primary, textAlign: 'center' },
    subtitle: { fontSize: 12, color: theme.secondary, textAlign: 'center', marginTop: 6, marginBottom: 24 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 14 },
    card: {
      width: '47%',
      backgroundColor: theme.card,
      borderRadius: 14,
      paddingVertical: 18,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.border,
      position: 'relative',
    },
    checkIcon: { position: 'absolute', top: 8, right: 8 },
    cardText: { color: theme.primary, fontSize: 12, fontWeight: '600', marginTop: 8 },
    footerText: { color: theme.secondary, fontSize: 11, textAlign: 'center', marginTop: 24 },
  });
