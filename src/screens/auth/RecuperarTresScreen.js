import React, { useState, useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { AuthHeader, MimoInput, PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';
import { MIN_PASSWORD_LENGTH } from '../../utils/validation';

// Paso 3 de recuperar contraseña: se guarda la nueva contraseña de la cuenta.
export default function RecuperarTresScreen({ navigation }) {
  const { resetPassword } = useContext(AppContext);
  const { styles } = useThemedStyles(createStyles);
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const handleSave = () => {
    if (newPass.length < MIN_PASSWORD_LENGTH) {
      showAlert('Contraseña muy corta', `Usa al menos ${MIN_PASSWORD_LENGTH} caracteres.`);
      return;
    }
    if (newPass !== confirmPass) {
      showAlert('Error', 'Verifica que ambas contraseñas coincidan.');
      return;
    }
    resetPassword(newPass);
    showAlert('¡Listo!', 'Tu contraseña ha sido actualizada.', [
      { text: 'Iniciar sesión', onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Inicio' }] }) },
    ]);
  };

  return (
    <View style={styles.container}>
      <AuthHeader />

      <MimoInput label="Nueva contraseña" placeholder="••••••••••••••••" value={newPass} onChangeText={setNewPass} isPassword />
      <MimoInput label="Confirmar contraseña" placeholder="••••••••••••••••" value={confirmPass} onChangeText={setConfirmPass} isPassword />

      <PrimaryButton title="Guardar" onPress={handleSave} style={{ marginTop: 25 }} />
    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background, justifyContent: 'center', padding: 28 },
  });
