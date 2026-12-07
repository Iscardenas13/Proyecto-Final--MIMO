
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback
} from 'react-native';

import { AuthHeader, PrimaryButton } from '../../components';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';

const CODE_LENGTH = 6;

export default function RecuperarDosScreen({ route, navigation }) {
  const { correo, code: expectedCode } = route.params || {};
  const { styles } = useThemedStyles(createStyles);
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(''));
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    const updated = [...digits];
    updated[index] = text.replace(/[^0-9]/g, '');
    setDigits(updated);

    if (updated[index] && index < CODE_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (event, index) => {
    if (
      event.nativeEvent.key === 'Backspace' &&
      !digits[index] &&
      index > 0
    ) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleNext = () => {
    Keyboard.dismiss();

    if (digits.join('') !== expectedCode) {
      showAlert('Código incorrecto', 'Revisa el código e inténtalo de nuevo.');
      return;
    }

    navigation.navigate('RecuperarTres');
  };

  return (
    <TouchableWithoutFeedback
      onPress={Keyboard.dismiss}
      accessible={false}
    >
      <View style={styles.container}>
        <AuthHeader
          title={'Recuperar\ncontraseña'}
          subtitle={'No te preocupes, nos pasa a\ntodos'}
        />

        <Text style={styles.instruction}>
          Introduce el código enviado a{'\n'}{correo}
        </Text>

        <View style={styles.codeRow}>
          {digits.map((digit, index) => (
            <TextInput
              key={index}
              ref={(el) => (inputs.current[index] = el)}
              style={styles.codeBox}
              maxLength={1}
              keyboardType="number-pad"
              value={digit}
              onChangeText={(txt) => handleChange(txt, index)}
              onKeyPress={(event) => handleKeyPress(event, index)}
            />
          ))}
        </View>

        <PrimaryButton
          title="Siguiente"
          onPress={handleNext}
          style={{ marginTop: 30 }}
        />
      </View>
    </TouchableWithoutFeedback>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      justifyContent: 'center',
      padding: 28,
    },
    instruction: {
      fontSize: 13,
      fontWeight: '600',
      color: theme.primary,
      textAlign: 'center',
      marginBottom: 24,
    },
    codeRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: 10,
    },
    codeBox: {
      width: 40,
      height: 45,
      backgroundColor: theme.card,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.primary,
      textAlign: 'center',
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.primary,
    },
  });
