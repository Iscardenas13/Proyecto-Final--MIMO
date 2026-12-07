import React, { useContext, useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MimoAvatar } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';
import { DAILY_REWARD_COINS, DAILY_REWARD_XP, PET_INTERACTION_XP } from '../../constants/rewards';

const PET_ACTIONS = ['Jugar', 'Alimentar', 'Acariciar'];

// Pantalla principal: mascota, acciones rápidas, check-in y progreso de hábitos del día.
export default function LobbyScreen({ navigation }) {
  const { userName, petName, habits, interactWithPet, dailyRewardClaimed, claimDailyReward } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);
  const [petMessage, setPetMessage] = useState('');
  const messageTimer = useRef(null);

  useEffect(() => () => clearTimeout(messageTimer.current), []);

  const activeHabits = habits.filter((h) => h.selected);
  const completedCount = activeHabits.filter((h) => h.completed).length;
  const totalCount = activeHabits.length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  const handlePetAction = (action) => {
    const { rewarded } = interactWithPet();
    const bonus = rewarded ? ` (+${PET_INTERACTION_XP} XP)` : '';
    const messages = {
      Jugar: `¡${petName} está súper feliz jugando contigo!${bonus}`,
      Alimentar: `¡Yum! A ${petName} le encantó su premio${bonus}`,
      Acariciar: `${petName} mueve la colita de alegría${bonus}`,
    };
    setPetMessage(messages[action]);
    clearTimeout(messageTimer.current);
    messageTimer.current = setTimeout(() => setPetMessage(''), 2500);
  };

  const handleClaimReward = () => {
    const { ok } = claimDailyReward();
    if (!ok) return;
    showAlert(
      '🎉 ¡Meta diaria completada!',
      `¡Completaste todos tus desafíos de hoy!\n\nRecibiste +${DAILY_REWARD_COINS} monedas y +${DAILY_REWARD_XP} XP para ${petName}.`
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>¡Bienvenido, {userName}!</Text>

      <MimoAvatar size={150} />
      {petMessage ? <Text style={styles.bubble}>{petMessage}</Text> : null}

      <View style={styles.actionsRow}>
        {PET_ACTIONS.map((action) => (
          <TouchableOpacity key={action} style={styles.pillBtn} onPress={() => handlePetAction(action)}>
            <Text style={styles.pillText}>{action}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.wideBtn} onPress={() => navigation.navigate('MimoEspacio')}>
        <Text style={styles.wideBtnText}>Espacio de {petName}</Text>
      </TouchableOpacity>

      <Text style={styles.questionText}>¿Cómo estás hoy?</Text>
      <TouchableOpacity style={styles.wideBtn} onPress={() => navigation.navigate('CheckIn')}>
        <Text style={styles.wideBtnText}>Hacer check-in</Text>
      </TouchableOpacity>

      <Text style={styles.statsLabel}>Tus estadísticas de hoy</Text>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${progressPercent}%`, backgroundColor: allCompleted ? theme.success : theme.info },
          ]}
        />
      </View>
      <Text style={styles.completedText}>
        {completedCount} de {totalCount} completados
      </Text>

      {allCompleted && (
        <TouchableOpacity
          style={[styles.rewardBtn, dailyRewardClaimed && styles.rewardBtnClaimed]}
          onPress={handleClaimReward}
          disabled={dailyRewardClaimed}
        >
          <Text style={[styles.rewardBtnText, dailyRewardClaimed && { color: theme.primary }]}>
            {dailyRewardClaimed
              ? `✓ Recompensa diaria reclamada (+${DAILY_REWARD_XP} XP)`
              : `🎁 ¡Todo listo! Reclamar +${DAILY_REWARD_COINS} monedas y +${DAILY_REWARD_XP} XP`}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 24, paddingTop: 50, alignItems: 'center' },
    title: { fontSize: 22, fontWeight: 'bold', color: theme.primary, marginBottom: 20 },
    bubble: {
      marginTop: 10,
      backgroundColor: theme.card,
      paddingHorizontal: 14,
      paddingVertical: 6,
      borderRadius: 15,
      color: theme.primary,
      fontSize: 12,
      fontWeight: '600',
      borderWidth: 1,
      borderColor: theme.border,
      overflow: 'hidden',
    },
    actionsRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', gap: 10, marginTop: 22, marginBottom: 14 },
    pillBtn: {
      flex: 1,
      backgroundColor: theme.card,
      borderRadius: 12,
      paddingVertical: 9,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.border,
    },
    pillText: { color: theme.primary, fontSize: 12, fontWeight: '600' },
    wideBtn: {
      width: '100%',
      backgroundColor: theme.card,
      borderRadius: 12,
      paddingVertical: 11,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.border,
      marginBottom: 18,
    },
    wideBtnText: { color: theme.primary, fontSize: 13, fontWeight: '600' },
    questionText: { color: theme.secondary, fontSize: 12, marginBottom: 8 },
    statsLabel: { color: theme.secondary, fontSize: 12, marginTop: 6, marginBottom: 12 },
    progressTrack: { width: '100%', height: 6, backgroundColor: theme.track, borderRadius: 3, overflow: 'hidden' },
    progressFill: { height: '100%' },
    completedText: { color: theme.primary, fontSize: 12, marginTop: 12, fontWeight: '500' },
    rewardBtn: { width: '100%', backgroundColor: theme.success, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 14 },
    rewardBtnClaimed: { backgroundColor: theme.card, borderWidth: 1, borderColor: theme.success },
    rewardBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: 'bold' },
  });
