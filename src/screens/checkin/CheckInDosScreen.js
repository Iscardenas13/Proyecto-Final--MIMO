import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

//exportamos la pantalla de CheckInDosScreen, que permite al usuario realizar un ejercicio de respiración guiada durante 2 minutos para mejorar su estado de ánimo y bienestar.

export default function CheckInDosScreen({ navigation }) {
  const { theme } = useContext(AppContext);
  const [seconds, setSeconds] = useState(120);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState('Listo');

    // Renderizamos la pantalla de CheckInDosScreen, que incluye un temporizador de 2 minutos, instrucciones para inhalar y exhalar, y botones para iniciar, pausar y reiniciar el ejercicio de respiración. También se proporcionan enlaces a sugerencias y ayuda profesional.

  useEffect(() => {
    let timer = null;
    if (running && seconds > 0) {
      timer = setInterval(() => {
        setSeconds((s) => s - 1);
        setPhase((prev) => (prev === 'Inhala 4.5 s' ? 'Exhala 6.5 s' : 'Inhala 4.5 s'));
      }, 1000);
    } else if (seconds === 0) {
      setRunning(false);
      setPhase('Completado');
    }
    return () => clearInterval(timer);
  }, [running, seconds]);

  // Función para reiniciar el temporizador y el estado del ejercicio de respiración.

  const handleReset = () => {
    setRunning(false);
    setSeconds(120);
    setPhase('Listo');
  };

  // Función para formatear el tiempo en minutos y segundos para mostrarlo en el temporizador.

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Renderizamos la pantalla de CheckInDosScreen, que incluye un temporizador de 2 minutos, instrucciones para inhalar y exhalar, y botones para iniciar, pausar y reiniciar el ejercicio de respiración. También se proporcionan enlaces a sugerencias y ayuda profesional. 

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.primary }]}>Check-In</Text>
      <Text style={[styles.subtitle, { color: theme.primary }]}>Descansa un poco{'\n'}Gracias por contarlo</Text>

      <View style={styles.topRow}>
        <View style={[styles.energyBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.boxLabel, { color: theme.primary }]}>Energía base</Text>
          <Ionicons name="battery-half" size={34} color="#F1C40F" />
        </View>
        <TouchableOpacity
          style={{ flex: 1, alignItems: 'center' }}
          onPress={() => Alert.alert('Sugerencia MIMO', 'Relájate y respira profundo. Puedes hacer una pausa de 2 minutos para mejorar tu estado de ánimo.')}
        >
          <Text style={[styles.linkText, { color: theme.primary }]}>Sugerencias para tu{'\n'}estado de ánimo</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.breathCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.breathHeader}>
          <Text style={[styles.boxLabel, { color: theme.primary }]}>Respiración</Text>
          <Text style={[styles.boxLabel, { color: theme.primary }]}>2 minutos</Text>
        </View>

        <View style={styles.timerRow}>
          <Text style={[styles.guideText, { color: theme.secondary }]}>Inhala{'\n'}4.5 s</Text>
          <View style={styles.watchCircle}>
            <Text style={styles.timerText}>{formatTime(seconds)}</Text>
            <Text style={styles.phaseText}>{phase}</Text>
          </View>
          <Text style={[styles.guideText, { color: theme.secondary }]}>Exhala{'\n'}6.5 s</Text>
        </View>

        <View style={styles.controlsRow}>
          <PrimaryButton
            title={running ? 'Pausar' : 'Inicia'}
            onPress={() => setRunning(!running)}
            style={{ flex: 1, height: 38 }}
          />
          <TouchableOpacity
            style={[styles.resetBtn, { borderColor: theme.primary }]}
            onPress={handleReset}
          >
            <Ionicons name="refresh" size={18} color={theme.primary} />
            <Text style={[styles.resetText, { color: theme.primary }]}>Reiniciar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={[styles.noteText, { color: theme.primary }]}>Si te incomoda regresa a tu respiración normal</Text>
      <Text style={[styles.noteText, { color: theme.primary }]}>¿Te sientes mal?</Text>
      <Text style={[styles.noteText, { color: theme.primary }]}>MIMO te puede ayudar a buscar ayuda</Text>

      <PrimaryButton
        title="Buscar ayuda profesional"
        icon="open-outline"
        onPress={() => Linking.openURL('https://www.gob.mx/salud/acciones-y-programas/linea-de-la-vida-297253')}
        style={{ width: '80%', alignSelf: 'center', height: 42, marginTop: 16 }}
      />

      <TouchableOpacity onPress={() => navigation.navigate('Main')} style={{ marginTop: 16, alignSelf: 'center' }}>
        <Text style={[styles.linkText, { color: theme.primary }]}>Volver al inicio</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

    // Estilos para la pantalla de CheckInDosScreen, que incluyen contenedores, tarjetas, botones y campos de texto.

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 22, paddingTop: 48 },
  title: { fontSize: 20, fontWeight: 'bold' },
  subtitle: { fontSize: 16, marginBottom: 16 },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  energyBox: { borderRadius: 12, padding: 12, alignItems: 'center', borderWidth: 1 },
  boxLabel: { fontSize: 11, fontWeight: '600', marginBottom: 4 },
  linkText: { fontSize: 12, textDecorationLine: 'underline', textAlign: 'center' },
  breathCard: { borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 18 },
  breathHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  timerRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginVertical: 10 },
  guideText: { fontSize: 11, textAlign: 'center' },
  watchCircle: { width: 105, height: 105, borderRadius: 52.5, backgroundColor: '#1E272E', borderWidth: 6, borderColor: '#2B8AE2', justifyContent: 'center', alignItems: 'center' },
  timerText: { color: '#2ECC71', fontSize: 20, fontWeight: 'bold' },
  phaseText: { color: '#FFFFFF', fontSize: 9, marginTop: 2 },
  controlsRow: { flexDirection: 'row', gap: 10, marginTop: 12, alignItems: 'center' },
  resetBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 38, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1.5, gap: 4 },
  resetText: { fontSize: 13, fontWeight: '600' },
  noteText: { fontSize: 11, textAlign: 'center', marginBottom: 6 },
});