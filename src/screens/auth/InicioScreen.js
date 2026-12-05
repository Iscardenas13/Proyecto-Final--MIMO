import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../../theme/colors';
import { MimoAvatar, MimoInput, PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

export default function InicioScreen({ navigation }) {
  const { userEmail, setUserEmail } = useContext(AppContext);
  const [email, setEmail] = useState(userEmail || '');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email.trim()) setUserEmail(email.trim());
    navigation.navigate('Bienvenida');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <MimoAvatar size={140} />
      <Text style={styles.title}>MIMO</Text>
      <Text style={styles.subtitle}>Bienestar a tu propio ritmo</Text>

      <View style={styles.form}>
        <MimoInput
          label="Correo Electronico"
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

        <PrimaryButton title="Iniciar Sesión" onPress={handleLogin} style={{ marginTop: 15 }} />

        <TouchableOpacity style={styles.registerBtn} onPress={() => navigation.navigate('Registro')}>
          <Text style={styles.registerText}>
            ¿No tienes cuenta? <Text style={styles.link}>Regístrate</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, justifyContent: 'center', padding: 28 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary, textAlign: 'center', marginTop: 14 },
  subtitle: { fontSize: 13, color: COLORS.secondary, textAlign: 'center', marginBottom: 32 },
  form: { width: '100%' },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: 15 },
  forgotText: { color: COLORS.secondary, fontSize: 11 },
  registerBtn: { marginTop: 28, alignItems: 'center' },
  registerText: { color: COLORS.primary, fontSize: 12 },
  link: { textDecorationLine: 'underline', fontWeight: 'bold' },
});