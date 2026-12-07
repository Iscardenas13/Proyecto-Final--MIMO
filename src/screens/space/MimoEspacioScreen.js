import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MimoRoomScene, PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { XP_PER_LEVEL } from '../../constants/rewards';

const LEVEL_SLOTS = [1, 2, 3];

// Espacio de la mascota: cuarto en vivo, nivel y XP, y accesos a Personalizar y Tienda.
export default function MimoEspacioScreen({ navigation }) {
  const { petName, level, xp } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Espacio de {petName}</Text>
      <View style={styles.subHeader}>
        <Text style={styles.petName}>{petName}</Text>
        <Text style={styles.levelText}>Nivel {level} ({xp}/{XP_PER_LEVEL} XP)</Text>
      </View>

      <MimoRoomScene />

      <Text style={styles.quote}>Está bien disfrutar estar contigo</Text>

      <View style={styles.levelsCard}>
        {LEVEL_SLOTS.map((slot) => {
          const unlocked = level >= slot;
          return (
            <View key={slot} style={styles.levelCol}>
              <Text style={styles.lvlLabel}>Nivel {slot}</Text>
              <View style={[styles.lvlBox, unlocked && styles.lvlBoxUnlocked]}>
                <Ionicons name={unlocked ? 'paw' : 'lock-closed-outline'} size={24} color={theme.primary} />
              </View>
            </View>
          );
        })}
      </View>
      <Text style={styles.xpNote}>Al completar hábitos ganas XP la cual te{'\n'}ayudará a evolucionar...</Text>

      <View style={styles.btnRow}>
        <PrimaryButton title="Personalizar" onPress={() => navigation.navigate('Personalizar')} style={{ flex: 1, height: 40 }} />
        <PrimaryButton title="Tienda" onPress={() => navigation.navigate('Tienda')} style={{ flex: 1, height: 40 }} />
      </View>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 24, paddingTop: 48 },
    title: { fontSize: 20, fontWeight: 'bold', color: theme.primary },
    subHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, marginBottom: 14 },
    petName: { fontSize: 18, fontWeight: '600', color: theme.primary },
    levelText: { fontSize: 15, fontWeight: '600', color: theme.primary },
    quote: { fontSize: 12, textAlign: 'center', marginVertical: 14, color: theme.primary },
    levelsCard: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: theme.card, borderColor: theme.border, borderRadius: 14, padding: 16, borderWidth: 1 },
    levelCol: { alignItems: 'center' },
    lvlLabel: { fontSize: 11, marginBottom: 8, color: theme.primary },
    lvlBox: { width: 46, height: 46, borderRadius: 10, borderWidth: 1, borderColor: theme.border, justifyContent: 'center', alignItems: 'center' },
    lvlBoxUnlocked: { backgroundColor: theme.primaryLight, borderColor: theme.primary },
    xpNote: { fontSize: 11, textAlign: 'center', marginVertical: 20, color: theme.secondary },
    btnRow: { flexDirection: 'row', gap: 16, marginTop: 6 },
  });
