import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { COLORS } from '../../theme/colors';
import { MimoAvatar, MimoInput, PrimaryButton } from '../../components/MimoComponents';

export default function RecuperarTresScreen({ navigation }) {
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const handleSave = () => {
    if (!newPass || newPass !== confirmPass) {
      Alert.alert('Error', 'Verifica que ambas contraseñas coincidan.');
      return;
    }
    Alert.alert('¡Listo!', 'Tu contraseña ha sido actualizada.', [
      { text: 'Iniciar Sesión', onPress: () => navigation.navigate('Inicio') },
    ]);
  };

  return (
    <View style={styles.container}>
      <MimoAvatar size={135} />
      <Text style={styles.title}>MIMO</Text>
      <Text style={styles.subtitle}>Bienestar a tu propio ritmo</Text>

      <MimoInput label="Nueva Contraseña" placeholder="••••••••••••••••" value={newPass} onChangeText={setNewPass} isPassword />
      <MimoInput label="Confirmar contraseña" placeholder="••••••••••••••••" value={confirmPass} onChangeText={setConfirmPass} isPassword />

      <PrimaryButton title="Guardar" onPress={handleSave} style={{ marginTop: 25 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', padding: 28 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary, textAlign: 'center', marginTop: 14 },
  subtitle: { fontSize: 12, color: COLORS.secondary, textAlign: 'center', marginBottom: 30 },
});