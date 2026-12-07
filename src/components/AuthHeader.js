import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { MimoAvatar } from './MimoAvatar';
import { useThemedStyles } from '../hooks/useThemedStyles';

// Encabezado de las pantallas de acceso: avatar, título y subtítulo.
export const AuthHeader = ({ title = 'MIMO', subtitle = 'Bienestar a tu propio ritmo', avatarSize = 135 }) => {
  const { styles } = useThemedStyles(createStyles);
  return (
    <>
      <MimoAvatar size={avatarSize} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    title: { fontSize: 26, fontWeight: 'bold', color: theme.primary, textAlign: 'center', marginTop: 14 },
    subtitle: { fontSize: 12, color: theme.secondary, textAlign: 'center', marginTop: 6, marginBottom: 24 },
  });
