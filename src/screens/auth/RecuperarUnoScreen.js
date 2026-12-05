import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { MimoAvatar, MimoInput, PrimaryButton } from '../../components/MimoComponents';

export default function RecuperarUnoScreen({ navigation }) {
  const [correo, setCorreo] = useState('');

  return (
    <View style={styles.container}>
      <MimoAvatar size={135} />
      <Text style={styles.title}>Recuperar{'\n'}Contrasena</Text>
      <Text style={styles.subtitle}>No te preocupes, nos pasa a{'\n'}todos</Text>

      <Text style={styles.instruction}>Ingresa un correo electronico para{'\n'}recuperar la contrasena</Text>

      <MimoInput
        label="Correo electronico"
        placeholder="correo@ejemplo.com"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
      />

      <PrimaryButton
        title="Siguiente"
        onPress={() => navigation.navigate('RecuperarDos', { correo: correo || 'correo@correo.com' })}
        style={{ marginTop: 25 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', padding: 28 },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.primary, textAlign: 'center', marginTop: 14 },
  subtitle: { fontSize: 12, color: COLORS.secondary, textAlign: 'center', marginTop: 6, marginBottom: 24 },
  instruction: { fontSize: 13, fontWeight: '600', color: COLORS.primary, textAlign: 'center', marginBottom: 24 },
});