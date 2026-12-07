import React, { useContext, useMemo } from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

// Botón primario reutilizable. Muestra un título y un ícono opcional.
export const PrimaryButton = ({ title, onPress, style, icon }) => {
  const { theme } = useContext(AppContext);
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <TouchableOpacity style={[styles.primaryBtn, style]} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.primaryBtnText}>{title}</Text>
      {icon && <Ionicons name={icon} size={18} color={theme.onPrimary} style={{ marginLeft: 8 }} />}
    </TouchableOpacity>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    primaryBtn: {
      backgroundColor: theme.primary,
      borderRadius: 25,
      height: 46,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 24,
      elevation: 2,
    },
    primaryBtnText: {
      color: theme.onPrimary,
      fontSize: 15,
      fontWeight: '600',
    },
  });
