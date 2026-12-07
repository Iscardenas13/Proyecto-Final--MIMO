import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { AuthHeader, MimoInput, PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';

// Pantalla de inicio de sesión. Valida el correo y la contraseña contra la cuenta guardada en el dispositivo.
export default function InicioScreen({ navigation }) {
  const { login, userEmail } = useContext(AppContext);
  const { styles } = useThemedStyles(createStyles);
  const [email, setEmail] = useState(userEmail || '');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password) {
      showAlert('Campos incompletos', 'Escribe tu correo y tu contraseña.');
      return;
    }
    const result = login(email, password);
    if (!result.ok) {
      if (result.reason === 'noAccount') {
        showAlert('Aún no tienes cuenta', 'Toca "Regístrate" para crear tu cuenta en este dispositivo.');
      } else {
        showAlert('Datos incorrectos', 'El correo o la contraseña no coinciden.');
      }
      return;
    }
    navigation.reset({ index: 0, routes: [{ name: result.onboardingDone ? 'Main' : 'Bienvenida' }] });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AuthHeader avatarSize={140} />

      <View style={styles.form}>
        <MimoInput
          label="Correo electrónico"
          placeholder="ejemplo@email.com"
          value={email}
          onChangeText={setEmail}
          rightIcon="pencil-outline"
          keyboardType="email-address"
        />
        <MimoInput
          label="Contraseña"
          placeholder="••••••••••••"
          value={password}
          onChangeText={setPassword}
          isPassword
        />

        <TouchableOpacity style={styles.forgotBtn} onPress={() => navigation.navigate('RecuperarUno')}>
          <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>

        <PrimaryButton title="Iniciar sesión" onPress={handleLogin} style={{ marginTop: 15 }} />

        <TouchableOpacity style={styles.registerBtn} onPress={() => navigation.navigate('Registro')}>
          <Text style={styles.registerText}>
            ¿No tienes cuenta? <Text style={styles.link}>Regístrate</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, justifyContent: 'center', padding: 28 },
    form: { width: '100%' },
    forgotBtn: { alignSelf: 'flex-end', marginBottom: 15 },
    forgotText: { color: theme.secondary, fontSize: 11 },
    registerBtn: { marginTop: 28, alignItems: 'center' },
    registerText: { color: theme.primary, fontSize: 12 },
    link: { textDecorationLine: 'underline', fontWeight: 'bold' },
  });
