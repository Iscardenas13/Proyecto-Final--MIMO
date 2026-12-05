import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { COLORS } from '../../theme/colors';
import { MimoAvatar } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

//Exportamos las funciones de la pantalla principal del lobby, donde se muestra el avatar de la mascota, las acciones que el usuario puede realizar con ella, y el progreso de los hábitos diarios.
export default function LobbyScreen({ navigation }) {
  const {
    userName,
    petName,
    habits,
    setXp,
    theme,
    dailyRewardClaimed,
    claimDailyReward,
  } = useContext(AppContext);
  const [petMessage, setPetMessage] = useState('');

  // Filtramos los hábitos activos y calculamos el progreso diario


  const activeHabits = habits.filter((h) => h.selected);
  const completedCount = activeHabits.filter((h) => h.completed).length;
  const totalCount = activeHabits.length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  const interactPet = (action) => {
    setXp((x) => x + 5);
    const messages = {
      Jugar: `¡${petName} está súper feliz jugando contigo! (+5 XP)`,
      Alimentar: `¡Yum! A ${petName} le encantó su premio (+5 XP)`,
      Acariciar: `${petName} mueve la colita de alegría (+5 XP)`,
    };
    setPetMessage(messages[action]);
    setTimeout(() => setPetMessage(''), 2500);
  };

  const handleClaimReward = () => {
    claimDailyReward();
    Alert.alert(
      '🎉 ¡Meta diaria completada!',
      `¡Completaste todos tus desafíos de hoy!\n\nRecibiste +50 monedas y +50 XP para ${petName}.`
    );
  };

  // Renderizamos la pantalla del lobby con el avatar de la mascota, las acciones disponibles, el progreso de los hábitos y la opción de reclamar la recompensa diaria si todos los hábitos están completados.

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={styles.title}>Bienvenido {userName}!</Text>

      <View style={styles.avatarSection}>
        <MimoAvatar size={150} />
        {petMessage ? <Text style={styles.bubble}>{petMessage}</Text> : null}
      </View>

      <View style={styles.actionsRow}>
        {['Jugar', 'Alimentar', 'Acariciar'].map((act) => (
          <TouchableOpacity key={act} style={styles.pillBtn} onPress={() => interactPet(act)}>
            <Text style={styles.pillText}>{act}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.wideBtn} onPress={() => navigation.navigate('MimoEspacio')}>
        <Text style={styles.wideBtnText}>Espacio de {petName}</Text>
      </TouchableOpacity>

      <Text style={styles.questionText}>¿Cómo estás hoy?</Text>
      <TouchableOpacity style={styles.wideBtn} onPress={() => navigation.navigate('CheckIn')}>
        <Text style={styles.wideBtnText}>Hacer Check-In</Text>
      </TouchableOpacity>

      <Text style={styles.statsLabel}>Tus estadísticas de hoy</Text>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${progressPercent}%`,
              backgroundColor: allCompleted ? '#2ECC71' : '#2B8AE2',
            },
          ]}
        />
      </View>
      <Text style={styles.completedText}>{completedCount}-{totalCount} completados</Text>

      {allCompleted && (
        <TouchableOpacity
          style={[styles.rewardBtn, dailyRewardClaimed && styles.rewardBtnClaimed]}
          onPress={handleClaimReward}
          disabled={dailyRewardClaimed}
        >
          <Text style={styles.rewardBtnText}>
            {dailyRewardClaimed
              ? '✓ Recompensa diaria reclamada (+50 XP)'
              : '🎁 ¡Todo listo! Reclamar +50 monedas y +50 XP'}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

// Estilos para la pantalla del lobby.

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, padding: 24, paddingTop: 50, alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.primary, marginBottom: 20 },
  avatarSection: { alignItems: 'center', marginBottom: 22 },
  bubble: {
    marginTop: 10,
    backgroundColor: COLORS.card,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 15,
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', gap: 10, marginBottom: 14 },
  pillBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingVertical: 9,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pillText: { color: COLORS.primary, fontSize: 12, fontWeight: '600' },
  wideBtn: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
  },
  wideBtnText: { color: COLORS.primary, fontSize: 13, fontWeight: '600' },
  questionText: { color: COLORS.secondary, fontSize: 12, marginBottom: 8 },
  statsLabel: { color: COLORS.secondary, fontSize: 12, marginTop: 6, marginBottom: 12 },
  progressTrack: { width: '100%', height: 6, backgroundColor: '#DCD3E8', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#2B8AE2' },
  completedText: { color: COLORS.primary, fontSize: 12, marginTop: 12, fontWeight: '500' },
  rewardBtn: {
    width: '100%',
    backgroundColor: '#2ECC71',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  rewardBtnClaimed: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#2ECC71',
  },
  rewardBtnText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: 'bold',
  },
});