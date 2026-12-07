import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet, ScrollView, Linking, Share, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';

const HELP_URL = 'https://www.gob.mx/salud/acciones-y-programas/linea-de-la-vida-297253';

const formatHour = (hour) => `${String(hour).padStart(2, '0')}:00`;

// Configuración: perfil, preferencias de recordatorios, modo oscuro, datos y sesión.
export default function ConfiguracionScreen({ navigation }) {
  const { userName, userEmail, darkMode, setDarkMode, settings, updateSettings, exportData, resetAll } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);

  const goToLogin = () => navigation.reset({ index: 0, routes: [{ name: 'Inicio' }] });

  const changeSummaryHour = (delta) => updateSettings({ summaryHour: (settings.summaryHour + delta + 24) % 24 });

  // Comparte o copia todos los datos del usuario en formato JSON.
  const handleExport = async () => {
    const json = exportData();
    try {
      if (Platform.OS === 'web') {
        await navigator.clipboard.writeText(json);
        showAlert('Datos copiados', 'Tus datos en formato JSON se copiaron al portapapeles.');
      } else {
        await Share.share({ title: 'Mis datos de MIMO', message: json });
      }
    } catch (error) {
      showAlert('No se pudo exportar', 'Inténtalo de nuevo en unos segundos.');
    }
  };

  const handleLogout = () =>
    showAlert('Cerrar sesión', '¿Seguro que deseas cerrar sesión?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Cerrar sesión', onPress: goToLogin },
    ]);

  const handleDeleteAccount = () =>
    showAlert('Borrar cuenta', '¿Seguro que quieres borrar tu cuenta y todos tus datos? Esta acción no se puede deshacer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: () => {
          resetAll();
          goToLogin();
        },
      },
    ]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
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
      <View style={styles.optionRow}>
        <Ionicons name="notifications-outline" size={26} color={theme.primary} />
        <Text style={[styles.optionTitle, { flex: 1, marginLeft: 14 }]}>Notificación por hábito</Text>
        <Switch
          value={settings.habitReminders}
          onValueChange={(value) => updateSettings({ habitReminders: value })}
          trackColor={{ false: theme.track, true: theme.primary }}
          thumbColor={theme.card}
        />
      </View>

      <View style={styles.optionRow}>
        <Ionicons name="document-text-outline" size={26} color={theme.primary} />
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={styles.optionTitle}>Resumen diario</Text>
          <View style={styles.hourRow}>
            <TouchableOpacity onPress={() => changeSummaryHour(-1)} disabled={!settings.summaryEnabled} hitSlop={8}>
              <Ionicons name="remove-circle-outline" size={22} color={settings.summaryEnabled ? theme.primary : theme.border} />
            </TouchableOpacity>
            <Text style={styles.optionSub}>
              Cada día a las <Text style={{ fontWeight: 'bold' }}>{formatHour(settings.summaryHour)}</Text> hrs
            </Text>
            <TouchableOpacity onPress={() => changeSummaryHour(1)} disabled={!settings.summaryEnabled} hitSlop={8}>
              <Ionicons name="add-circle-outline" size={22} color={settings.summaryEnabled ? theme.primary : theme.border} />
            </TouchableOpacity>
          </View>
        </View>
        <Switch
          value={settings.summaryEnabled}
          onValueChange={(value) => updateSettings({ summaryEnabled: value })}
          trackColor={{ false: theme.track, true: theme.primary }}
          thumbColor={theme.card}
        />
      </View>

      <View style={styles.optionRow}>
        <Ionicons name="contrast-outline" size={26} color={theme.primary} />
        <Text style={[styles.optionTitle, { flex: 1, marginLeft: 14 }]}>Modo oscuro</Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: theme.track, true: theme.primary }}
          thumbColor={theme.card}
        />
      </View>

      <View style={styles.legalSection}>
        <Text style={styles.legalHeader}>Legal</Text>
        <TouchableOpacity style={styles.linkRow} onPress={() => showAlert('Privacidad', 'Tus datos se guardan únicamente en este dispositivo.')}>
          <Text style={styles.linkText}>Privacidad y derechos ↗</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkRow} onPress={handleExport}>
          <Text style={styles.linkText}>Descargar mis datos ↗</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color={theme.primary} style={{ marginRight: 10 }} />
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDeleteAccount}>
          <Ionicons name="trash-outline" size={22} color={theme.onPrimary} style={{ marginRight: 10 }} />
          <Text style={styles.deleteText}>Borrar mi cuenta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkRow} onPress={() => Linking.openURL(HELP_URL)}>
          <Text style={styles.linkText}>Buscar ayuda profesional ↗</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 24, paddingTop: 48 },
    title: { fontSize: 20, fontWeight: 'bold', color: theme.primary, marginBottom: 16 },
    profileRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 22, gap: 14 },
    avatarInitial: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: theme.primary, justifyContent: 'center', alignItems: 'center' },
    initialText: { fontSize: 22, fontWeight: 'bold', color: theme.primary },
    userName: { fontSize: 13, fontWeight: 'bold', color: theme.primary },
    userEmail: { fontSize: 12, color: theme.primary },
    sectionTitle: { fontSize: 13, fontWeight: 'bold', color: theme.primary, marginBottom: 12 },
    optionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
    optionTitle: { fontSize: 13, color: theme.primary },
    optionSub: { fontSize: 12, color: theme.primary },
    hourRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
    legalSection: { marginTop: 20 },
    legalHeader: { fontSize: 12, fontWeight: 'bold', color: theme.primary, marginBottom: 8 },
    linkRow: { marginBottom: 10 },
    linkText: { fontSize: 13, color: theme.primary, textDecorationLine: 'underline' },
    logoutBtn: { flexDirection: 'row', backgroundColor: theme.card, borderColor: theme.primary, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 18, alignItems: 'center', marginTop: 14, borderWidth: 1.5 },
    logoutText: { color: theme.primary, fontSize: 14, fontWeight: 'bold' },
    deleteBtn: { flexDirection: 'row', backgroundColor: theme.primary, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 18, alignItems: 'center', marginVertical: 14 },
    deleteText: { color: theme.onPrimary, fontSize: 14, fontWeight: 'bold' },
  });
