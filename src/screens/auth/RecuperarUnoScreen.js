import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AuthHeader, MimoInput, PrimaryButton } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';
import { isValidEmail } from '../../utils/validation';

// Paso 1 de recuperar contraseña: se pide el correo de la cuenta.
// Como la app no tiene servidor de correo, el código de verificación se muestra en pantalla (simulado).
export default function RecuperarUnoScreen({ navigation }) {
  const { requestRecovery } = useContext(AppContext);
  const { styles } = useThemedStyles(createStyles);
  const [correo, setCorreo] = useState('');

  const handleNext = () => {
    if (!isValidEmail(correo)) {
      showAlert('Correo no válido', 'Escribe el correo con el que creaste tu cuenta.');
      return;
    }
    const result = requestRecovery(correo);
    if (!result.ok) {
      showAlert('Sin coincidencias', 'No encontramos una cuenta con ese correo en este dispositivo.');
      return;
    }
    showAlert(
      'Código enviado (simulado)',
      `Esta versión no envía correos reales. Tu código de verificación es: ${result.code}`,
      [{ text: 'Continuar', onPress: () => navigation.navigate('RecuperarDos', { correo: correo.trim(), code: result.code }) }]
    );
  };

  return (
    <View style={styles.container}>
      <AuthHeader title={'Recuperar\ncontraseña'} subtitle={'No te preocupes, nos pasa a\ntodos'} />

      <Text style={styles.instruction}>Ingresa tu correo electrónico para{'\n'}recuperar la contraseña</Text>

      <MimoInput
        label="Correo electrónico"
        placeholder="correo@ejemplo.com"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
      />

      <PrimaryButton title="Siguiente" onPress={handleNext} style={{ marginTop: 25 }} />
    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background, justifyContent: 'center', padding: 28 },
    instruction: { fontSize: 13, fontWeight: '600', color: theme.primary, textAlign: 'center', marginBottom: 24 },
  });
