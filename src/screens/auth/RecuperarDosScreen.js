import React, { useState, useRef } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { MimoAvatar, PrimaryButton } from '../../components/MimoComponents';

export default function RecuperarDosScreen({ route, navigation }) {
  const correo = route.params?.correo || 'correo@correo.com';
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    const updated = [...code];
    updated[index] = text;
    setCode(updated);
    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      <MimoAvatar size={135} />
      <Text style={styles.title}>Recuperar{'\n'}Contrasena</Text>
      <Text style={styles.subtitle}>No te preocupes, nos pasa a{'\n'}todos</Text>

      <Text style={styles.instruction}>Introduce el codigo enviado a{'\n'}{correo}</Text>

      <View style={styles.codeRow}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={(el) => (inputs.current[index] = el)}
            style={styles.codeBox}
            maxLength={1}
            keyboardType="number-pad"
            value={digit}
            onChangeText={(txt) => handleChange(txt, index)}
          />
        ))}
      </View>

      <PrimaryButton title="Siguiente" onPress={() => navigation.navigate('RecuperarTres')} style={{ marginTop: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', padding: 28 },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.primary, textAlign: 'center', marginTop: 14 },
  subtitle: { fontSize: 12, color: COLORS.secondary, textAlign: 'center', marginTop: 6, marginBottom: 24 },
  instruction: { fontSize: 13, fontWeight: '600', color: COLORS.primary, textAlign: 'center', marginBottom: 24 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 10 },
  codeBox: {
    width: 40,
    height: 45,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});