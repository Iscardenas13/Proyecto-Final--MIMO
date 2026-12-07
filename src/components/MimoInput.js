import React, { useContext, useMemo, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

// Campo de texto reutilizable con etiqueta, ícono opcional y botón para mostrar/ocultar contraseña.
export const MimoInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  isPassword = false,
  rightIcon,
  keyboardType = 'default',
}) => {
  const { theme } = useContext(AppContext);
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [hidden, setHidden] = useState(isPassword);

  return (
    <View style={styles.inputWrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={theme.secondary}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
        {isPassword ? (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={theme.primary} />
          </TouchableOpacity>
        ) : rightIcon ? (
          <Ionicons name={rightIcon} size={18} color={theme.primary} />
        ) : null}
      </View>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    inputWrapper: { width: '100%', marginBottom: 14 },
    label: { color: theme.primary, fontSize: 13, fontWeight: '600', marginBottom: 5, marginLeft: 8 },
    inputBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.card,
      borderRadius: 25,
      height: 44,
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: theme.border,
    },
    input: { flex: 1, color: theme.textDark, fontSize: 14 },
  });
