import { Alert, Platform } from 'react-native';

// Alert.alert no hace nada en la versión web de React Native, por eso se usa este envoltorio:
// en celular muestra la alerta nativa y en navegador usa window.alert / window.confirm.
// `buttons` tiene el mismo formato que Alert.alert: [{ text, style, onPress }].
export function showAlert(title, message, buttons) {
  if (Platform.OS !== 'web') {
    Alert.alert(title, message, buttons);
    return;
  }
  const text = message ? `${title}\n\n${message}` : title;
  if (!buttons || buttons.length <= 1) {
    window.alert(text);
    buttons?.[0]?.onPress?.();
    return;
  }
  const cancelButton = buttons.find((b) => b.style === 'cancel');
  const confirmButton = buttons.find((b) => b.style !== 'cancel');
  if (window.confirm(text)) confirmButton?.onPress?.();
  else cancelButton?.onPress?.();
}
