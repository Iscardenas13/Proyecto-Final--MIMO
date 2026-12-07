import React, { useState, useContext } from 'react';
import { Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthHeader, MimoInput, PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';
import { isValidEmail, MIN_PASSWORD_LENGTH } from '../../utils/validation';

// Pantalla de registro. Crea la cuenta local del dispositivo y continúa al onboarding.
export default function RegistroScreen({ navigation }) {
  const { registerAccount } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [pass, setPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [accepted, setAccepted] = useState(false);

  const handleRegister = () => {
    if (!nombre.trim() || !correo.trim() || !pass) {
      showAlert('Campos incompletos', 'Por favor llena todos los datos para crear tu cuenta.');
      return;
    }
    if (!isValidEmail(correo)) {
      showAlert('Correo no válido', 'Escribe un correo con el formato nombre@dominio.com');
      return;
    }
    if (pass.length < MIN_PASSWORD_LENGTH) {
      showAlert('Contraseña muy corta', `Usa al menos ${MIN_PASSWORD_LENGTH} caracteres.`);
      return;
    }
    if (pass !== confirmPass) {
      showAlert('Error', 'Las contraseñas no coinciden.');
      return;
    }
    if (!accepted) {
      showAlert('Términos', 'Debes aceptar los Términos y Condiciones.');
      return;
    }
    const result = registerAccount({ name: nombre.trim(), email: correo.trim(), password: pass });
    if (!result.ok) {
      showAlert(
        'Ya hay una cuenta',
        'Este dispositivo ya tiene una cuenta. Inicia sesión o bórrala desde Configuración para crear otra.'
      );
      return;
    }
    navigation.reset({ index: 0, routes: [{ name: 'Bienvenida' }] });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AuthHeader avatarSize={125} />

      <MimoInput label="Nombre" placeholder="Tu nombre" value={nombre} onChangeText={setNombre} />
      <MimoInput label="Correo electrónico" placeholder="correo@ejemplo.com" value={correo} onChangeText={setCorreo} keyboardType="email-address" />
      <MimoInput label="Contraseña" placeholder="••••••••••••••••" value={pass} onChangeText={setPass} isPassword />
      <MimoInput label="Confirmar contraseña" placeholder="••••••••••••••••" value={confirmPass} onChangeText={setConfirmPass} isPassword />

      <TouchableOpacity style={styles.termsRow} onPress={() => setAccepted(!accepted)}>
        <Ionicons name={accepted ? 'checkbox' : 'square-outline'} size={20} color={theme.primary} />
        <Text style={styles.termsText}>
          Aceptar <Text style={styles.link}>Términos y Condiciones</Text>
        </Text>
      </TouchableOpacity>

      <PrimaryButton title="Crear cuenta" onPress={handleRegister} style={{ marginTop: 10 }} />
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, justifyContent: 'center', padding: 28 },
    termsRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 12, marginLeft: 8 },
    termsText: { color: theme.primary, fontSize: 12, marginLeft: 8 },
    link: { textDecorationLine: 'underline', fontWeight: '600' },
  });
