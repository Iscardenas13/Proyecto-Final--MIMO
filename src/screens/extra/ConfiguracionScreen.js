import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet, ScrollView, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { AppContext } from '../../context/AppContext';

//exportamos la pantalla de ConfiguracionScreen, que permite al usuario ajustar configuraciones de la aplicación, como notificaciones, modo oscuro y opciones legales./

export default function ConfiguracionScreen({ navigation }) {
  const { userName, userEmail, darkMode, setDarkMode, theme } = useContext(AppContext);

// Renderizamos la pantalla de ConfiguracionScreen, que incluye información del usuario, opciones de notificación, modo oscuro y enlaces legales.

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={styles.title}>Configuración</Text>

      <View style={styles.profileRow}>
        <View style={styles.avatarInitial}>
          <Text style={styles.initialText}>{userName ? userName[0].toUpperCase() : 'A'}</Text>
        </View>
        <View>
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Notificaciones</Text>

      <View style={styles.notifRow}>
        <Ionicons name="notifications-outline" size={28} color="#000" />
        <TouchableOpacity
          style={styles.notifBox}
          onPress={() => Alert.alert('Notificaciones', 'Recordatorios por hábito activados.')}
        >
          <Text style={styles.notifText}>Notificación por hábito</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.optionRow}>
        <Ionicons name="document-text-outline" size={26} color="#000" />
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={styles.optionTitle}>Resumen</Text>
          <Text style={styles.optionSub}>Cada día a las <Text style={{ fontWeight: 'bold' }}>21:00</Text> hrs</Text>
        </View>
        <TouchableOpacity onPress={() => Alert.alert('Horario', 'Hora de resumen configurada a las 21:00 hrs.')}>
          <Ionicons name="create-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.optionRow}>
        <Ionicons name="contrast-outline" size={26} color="#000" />
        <Text style={[styles.optionTitle, { flex: 1, marginLeft: 14 }]}>Modo Oscuro</Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#D1C4E9', true: COLORS.primary }}
          thumbColor="#000"
        />
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeader}>Legal</Text>
        <TouchableOpacity style={styles.linkRow} onPress={() => Alert.alert('Privacidad', 'Tus datos están protegidos localmente.')}>
          <Text style={styles.linkText}>Privacidad y derechos ↗</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkRow} onPress={() => Alert.alert('Exportar', 'Tus registros han sido descargados en formato JSON.')}>
          <Text style={styles.linkText}>Descargar mis datos ↗</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() =>
            Alert.alert('Cerrar Sesión', '¿Seguro que deseas cerrar sesión?', [
              { text: 'Cancelar', style: 'cancel' },
              {
                text: 'Cerrar Sesión',
                onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Inicio' }] }),
              },
            ])
          }
        >
          <Ionicons name="log-out-outline" size={22} color={COLORS.primary} style={{ marginRight: 10 }} />
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() =>
            Alert.alert('Borrar Cuenta', '¿Seguro que deseas cerrar sesión y reiniciar tus datos?', [
              { text: 'Cancelar', style: 'cancel' },
              { text: 'Borrar', style: 'destructive', onPress: () => navigation.replace('Inicio') },
            ])
          }
        >
          <Ionicons name="trash-outline" size={22} color={COLORS.white} style={{ marginRight: 10 }} />
          <Text style={styles.deleteText}>Borrar mi Cuenta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkRow}
          onPress={() => Linking.openURL('https://www.gob.mx/salud/acciones-y-programas/linea-de-la-vida-297253')}
        >
          <Text style={styles.linkText}>Buscar ayuda profesional ↗</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Estilos para la pantalla de ConfiguracionScreen.

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background, padding: 24, paddingTop: 48, justifyContent: 'space-between' },
  title: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary, marginBottom: 16 },
  profileRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 22, gap: 14 },
  avatarInitial: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: '#000', justifyContent: 'center', alignItems: 'center' },
  initialText: { fontSize: 22, fontWeight: 'bold', color: '#000' },
  userName: { fontSize: 13, fontWeight: 'bold', color: COLORS.primary },
  userEmail: { fontSize: 12, color: COLORS.primary },
  sectionTitle: { fontSize: 13, fontWeight: 'bold', color: COLORS.primary, marginBottom: 12 },
  notifRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 18 },
  notifBox: { flex: 1, backgroundColor: COLORS.card, borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  notifText: { color: COLORS.primary, fontSize: 13 },
  optionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  optionTitle: { fontSize: 13, color: COLORS.primary },
  optionSub: { fontSize: 12, color: COLORS.primary },
  legalSection: { marginTop: 30 },
  legalHeader: { fontSize: 12, fontWeight: 'bold', color: COLORS.primary, marginBottom: 8 },
  linkRow: { marginBottom: 10 },
  linkText: { fontSize: 13, color: COLORS.primary, textDecorationLine: 'underline' },
  logoutBtn: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 18, alignItems: 'center', marginTop: 14, borderWidth: 1.5, borderColor: COLORS.primary },
  logoutText: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold' },
  deleteBtn: { flexDirection: 'row', backgroundColor: COLORS.primary, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 18, alignItems: 'center', marginVertical: 14 },
  deleteText: { color: COLORS.white, fontSize: 14, fontWeight: 'bold' },
});