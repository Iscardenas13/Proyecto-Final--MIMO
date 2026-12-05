import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MimoRoomScene, PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

//exportamos la pantalla de MimoEspacioScreen, que muestra el espacio del usuario con su mascota, el nivel y la experiencia, y permite personalizar la mascota o ir a la tienda.

export default function MimoEspacioScreen({ navigation }) {
  const { petName, level, xp, theme } = useContext(AppContext);

// Renderizamos la pantalla del espacio de la mascota, mostrando el nombre, nivel, experiencia, el escenario en vivo y botones para personalizar o ir a la tienda.
  
  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.primary }]}>Espacio de {petName}</Text>
      <View style={styles.subHeader}>
        <Text style={[styles.petName, { color: theme.primary }]}>{petName}</Text>
        <Text style={[styles.levelText, { color: theme.primary }]}>Nivel {level} ({xp} XP)</Text>
      </View>

      {/* Escenario conectado en vivo a equippedDecors y equippedAccessories */}
      <MimoRoomScene />

      <Text style={[styles.quote, { color: theme.primary }]}>Está bien disfrutar estar contigo</Text>

      <View style={[styles.levelsCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {['Nivel 1', 'Nivel 2', 'Nivel 3'].map((lvl, i) => (
          <View key={lvl} style={styles.levelCol}>
            <Text style={[styles.lvlLabel, { color: theme.primary }]}>{lvl}</Text>
            <View style={[styles.lvlBox, { borderColor: theme.border }, i === 0 && { backgroundColor: theme.primaryLight, borderColor: theme.primary }]}>
              <Ionicons name={i === 0 ? 'paw' : 'lock-closed-outline'} size={24} color={theme.primary} />
            </View>
          </View>
        ))}
      </View>

      <Text style={[styles.xpNote, { color: theme.secondary }]}>
        Al completar hábitos ganas XP la cual te{'\n'}ayudará a evolucionar...
      </Text>

      <View style={styles.btnRow}>
        <PrimaryButton title="Personalizar" onPress={() => navigation.navigate('Personalizar')} style={{ flex: 1, height: 40 }} />
        <PrimaryButton title="Tienda" onPress={() => navigation.navigate('Tienda')} style={{ flex: 1, height: 40 }} />
      </View>
    </ScrollView>
  );
}

// Estilos para la pantalla del espacio de la mascota.

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, paddingTop: 48 },
  title: { fontSize: 20, fontWeight: 'bold' },
  subHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, marginBottom: 14 },
  petName: { fontSize: 18, fontWeight: '600' },
  levelText: { fontSize: 15, fontWeight: '600' },
  quote: { fontSize: 12, textAlign: 'center', marginVertical: 14 },
  levelsCard: { flexDirection: 'row', justifyContent: 'space-around', borderRadius: 14, padding: 16, borderWidth: 1 },
  levelCol: { alignItems: 'center' },
  lvlLabel: { fontSize: 11, marginBottom: 8 },
  lvlBox: { width: 46, height: 46, borderRadius: 10, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  xpNote: { fontSize: 11, textAlign: 'center', marginVertical: 20, fontFamily: 'monospace' },
  btnRow: { flexDirection: 'row', gap: 16, marginTop: 6 },
});