import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { MimoAvatar, MimoInput, PrimaryButton } from '../../components/MimoComponents';
import { AppContext } from '../../context/AppContext';

export default function RegistroScreen({ navigation }) {
  const { setUserName, setUserEmail } = useContext(AppContext);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [pass, setPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [accepted, setAccepted] = useState(false);

  const handleRegister = () => {
    if (!nombre.trim() || !correo.trim() || !pass.trim()) {
      Alert.alert('Campos incompletos', 'Por favor llena todos los datos para crear tu cuenta.');
      return;
    }
    if (pass !== confirmPass) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }
    if (!accepted) {
      Alert.alert('Términos', 'Debes aceptar los Términos y Condiciones.');
      return;
    }
    setUserName(nombre.trim());
    setUserEmail(correo.trim());
    navigation.navigate('Bienvenida');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <MimoAvatar size={125} />
      <Text style={styles.title}>MIMO</Text>
      <Text style={styles.subtitle}>Bienestar a tu propio ritmo</Text>

      <MimoInput label="Nombre" placeholder="..." value={nombre} onChangeText={setNombre} />
      <MimoInput label="Correo electronico" placeholder="correo@ejemplo.com" value={correo} onChangeText={setCorreo} keyboardType="email-address" />
      <MimoInput label="Contraseña" placeholder="••••••••••••••••" value={pass} onChangeText={setPass} isPassword />
      <MimoInput label="Confirmar contraseña" placeholder="••••••••••••••••" value={confirmPass} onChangeText={setConfirmPass} isPassword />

      <TouchableOpacity style={styles.termsRow} onPress={() => setAccepted(!accepted)}>
        <Ionicons name={accepted ? 'checkbox' : 'square-outline'} size={20} color={COLORS.primary} />
        <Text style={styles.termsText}>
          Aceptar <Text style={styles.link}>Terminos y Condiciones</Text>
        </Text>
      </TouchableOpacity>

      <PrimaryButton title="Crear cuenta" onPress={handleRegister} style={{ marginTop: 10 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, justifyContent: 'center', padding: 28 },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.primary, textAlign: 'center', marginTop: 10 },
  subtitle: { fontSize: 12, color: COLORS.secondary, textAlign: 'center', marginBottom: 20 },
  termsRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 12, marginLeft: 8 },
  termsText: { color: COLORS.primary, fontSize: 12, marginLeft: 8 },
  link: { textDecorationLine: 'underline', fontWeight: '600' },
});