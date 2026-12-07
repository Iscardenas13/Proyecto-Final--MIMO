import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';
import { CHECKIN_COINS, CHECKIN_XP } from '../../constants/rewards';

const SESSION_SECONDS = 120;
const INHALE_SECONDS = 4.5;
const CYCLE_SECONDS = 11; // 4.5 s inhalar + 6.5 s exhalar
const HELP_URL = 'https://www.gob.mx/salud/acciones-y-programas/linea-de-la-vida-297253';

const ENERGY_ICONS = [
  { icon: 'battery-dead', color: '#E74C3C' },
  { icon: 'battery-half', color: '#F1C40F' },
  { icon: 'battery-full', color: '#2ECC71' },
];

const formatTime = (sec) => {
  const m = Math.floor(sec / 60).toString().padStart(2, '0');
  const s = (sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

// Segundo paso del check-in: ejercicio de respiración guiada de 2 minutos y acceso a ayuda profesional.
export default function CheckInDosScreen({ route, navigation }) {
  const { energy = 1, rewarded = false } = route.params || {};
  const { theme } = useContext(AppContext);
  const { styles } = useThemedStyles(createStyles);
  const [seconds, setSeconds] = useState(SESSION_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    if (seconds <= 0) {
      setRunning(false);
      return undefined;
    }
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [running, seconds]);

  const elapsed = SESSION_SECONDS - seconds;
  let phase = 'Listo';
  if (seconds === 0) phase = 'Completado';
  else if (running) phase = elapsed % CYCLE_SECONDS < INHALE_SECONDS ? 'Inhala' : 'Exhala';

  const handleToggle = () => {
    if (seconds === 0) setSeconds(SESSION_SECONDS);
    setRunning((r) => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setSeconds(SESSION_SECONDS);
  };

  const energyIcon = ENERGY_ICONS[energy] || ENERGY_ICONS[1];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Check-In</Text>
      <Text style={styles.subtitle}>Descansa un poco{'\n'}Gracias por contarlo</Text>
      {rewarded && <Text style={styles.reward}>¡Ganaste +{CHECKIN_COINS} monedas y +{CHECKIN_XP} XP!</Text>}

      <View style={styles.topRow}>
        <View style={styles.energyBox}>
          <Text style={styles.boxLabel}>Energía de hoy</Text>
          <Ionicons name={energyIcon.icon} size={34} color={energyIcon.color} />
        </View>
        <TouchableOpacity
          style={{ flex: 1, alignItems: 'center' }}
          onPress={() => showAlert('Sugerencia MIMO', 'Relájate y respira profundo. Puedes hacer una pausa de 2 minutos para mejorar tu estado de ánimo.')}
        >
          <Text style={styles.linkText}>Sugerencias para tu{'\n'}estado de ánimo</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.breathCard}>
        <View style={styles.breathHeader}>
          <Text style={styles.boxLabel}>Respiración</Text>
          <Text style={styles.boxLabel}>2 minutos</Text>
        </View>
        <View style={styles.timerRow}>
          <Text style={styles.guideText}>Inhala{'\n'}4.5 s</Text>
          <View style={styles.watchCircle}>
            <Text style={styles.timerText}>{formatTime(seconds)}</Text>
            <Text style={styles.phaseText}>{phase}</Text>
          </View>
          <Text style={styles.guideText}>Exhala{'\n'}6.5 s</Text>
        </View>
        <View style={styles.controlsRow}>
          <PrimaryButton title={running ? 'Pausar' : 'Iniciar'} onPress={handleToggle} style={{ flex: 1, height: 38 }} />
          <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
            <Ionicons name="refresh" size={18} color={theme.primary} />
            <Text style={styles.resetText}>Reiniciar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.noteText}>Si te incomoda regresa a tu respiración normal</Text>
      <Text style={styles.noteText}>¿Te sientes mal?</Text>
      <Text style={styles.noteText}>MIMO te puede ayudar a buscar ayuda</Text>
      <PrimaryButton
        title="Buscar ayuda profesional"
        icon="open-outline"
        onPress={() => Linking.openURL(HELP_URL)}
        style={{ width: '80%', alignSelf: 'center', height: 42, marginTop: 16 }}
      />
      <TouchableOpacity onPress={() => navigation.navigate('Main')} style={{ marginTop: 16, alignSelf: 'center' }}>
        <Text style={styles.linkText}>Volver al inicio</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 22, paddingTop: 48 },
    title: { fontSize: 20, fontWeight: 'bold', color: theme.primary },
    subtitle: { fontSize: 16, marginBottom: 16, color: theme.primary },
    reward: { fontSize: 12, fontWeight: '600', color: theme.success, marginBottom: 12 },
    topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    energyBox: { backgroundColor: theme.card, borderColor: theme.border, borderRadius: 12, padding: 12, alignItems: 'center', borderWidth: 1 },
    boxLabel: { fontSize: 11, fontWeight: '600', marginBottom: 4, color: theme.primary },
    linkText: { fontSize: 12, textDecorationLine: 'underline', textAlign: 'center', color: theme.primary },
    breathCard: { backgroundColor: theme.card, borderColor: theme.border, borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 18 },
    breathHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    timerRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginVertical: 10 },
    guideText: { fontSize: 11, textAlign: 'center', color: theme.secondary },
    watchCircle: { width: 105, height: 105, borderRadius: 52.5, backgroundColor: '#1E272E', borderWidth: 6, borderColor: '#2B8AE2', justifyContent: 'center', alignItems: 'center' },
    timerText: { color: '#2ECC71', fontSize: 20, fontWeight: 'bold' },
    phaseText: { color: '#FFFFFF', fontSize: 10, marginTop: 2 },
    controlsRow: { flexDirection: 'row', gap: 10, marginTop: 12, alignItems: 'center' },
    resetBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 38, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1.5, borderColor: theme.primary, gap: 4 },
    resetText: { fontSize: 13, fontWeight: '600', color: theme.primary },
    noteText: { fontSize: 11, textAlign: 'center', marginBottom: 6, color: theme.primary },
  });
