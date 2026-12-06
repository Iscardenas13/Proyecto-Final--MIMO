import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { MimoAvatar, MimoInput, PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

//exportamos la pantalla de BienvenidaScreen, que permite al usuario elegir a su compañero (mascota) y asignarle un nombre.

export default function BienvenidaScreen({ navigation }) {
  const { petType, setPetType, petName, setPetName } = useContext(AppContext);

  // Renderizamos la pantalla de BienvenidaScreen, que incluye el logo de la app, un avatar de la mascota, opciones para elegir el tipo de mascota, un campo de texto para asignar un nombre y un botón para continuar al siguiente paso.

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
      <Text style={styles.greeting}>Hola, Nos cuidamos juntos?</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Elije a tu companero</Text>
        <View style={styles.choiceRow}>
          <TouchableOpacity
            style={[styles.choiceBtn, petType === 'Criatura Mimo' && styles.choiceBtnSelected]}
            onPress={() => setPetType('Criatura Mimo')}
          >
            <Ionicons name="leaf-outline" size={16} color={COLORS.primary} />
            <Text style={styles.choiceText}>Criatura Mimo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.choiceBtn, petType === 'Perrito' && styles.choiceBtnSelected]}
            onPress={() => setPetType('Perrito')}
          >
            <Ionicons name="paw-outline" size={16} color={COLORS.primary} />
            <Text style={styles.choiceText}>Perrito</Text>
            {petType === 'Perrito' && <Ionicons name="checkmark-circle" size={16} color={COLORS.primary} style={{ marginLeft: 4 }} />}
          </TouchableOpacity>
        </View>
      </View>

      {/* Campo de texto para asignar un nombre a la mascota, con un icono de lápiz a la derecha. */}

      <MimoInput
        label="Como se llama?"
        placeholder="Mimo"
        value={petName}
        onChangeText={setPetName}
        rightIcon="pencil-outline"
      />

      <PrimaryButton
        title="Continuar"
        icon="arrow-forward"
        onPress={() => navigation.navigate('HabitosInicial')}
        style={{ marginTop: 22 }}
      />

      <Text style={styles.footerNote}>Podras cambiar su aparencia mas adelante</Text>
    </ScrollView>
  );
}

// Estilos para la pantalla de BienvenidaScreen.

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, padding: 26, justifyContent: 'space-between' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 },
  brand: { fontSize: 22, fontWeight: 'bold', color: COLORS.primary },
  tagline: { fontSize: 9, color: COLORS.secondary, fontWeight: '600' },
  progressRow: { flexDirection: 'row', gap: 8, marginVertical: 14 },
  progressBar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: COLORS.primaryLight },
  progressActive: { backgroundColor: COLORS.primary },
  greeting: { fontSize: 14, fontWeight: '600', color: COLORS.primary, textAlign: 'center', marginVertical: 14 },
  section: { marginBottom: 14 },
  label: { color: COLORS.primary, fontSize: 13, fontWeight: '600', marginBottom: 8, marginLeft: 6 },
  choiceRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  choiceBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  choiceBtnSelected: {
    backgroundColor: '#E5D8F2',
    borderColor: COLORS.primary,
  },
  choiceText: { color: COLORS.primary, fontSize: 12, fontWeight: '600' },
  footerNote: { color: COLORS.primary, fontSize: 11, textAlign: 'center', marginTop: 18 },
});