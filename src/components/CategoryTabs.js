import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useThemedStyles } from '../hooks/useThemedStyles';

// Pestañas de categoría (Accesorios / Decoración) que comparten la tienda y el closet.
export const CategoryTabs = ({ categories, selected, onSelect }) => {
  const { styles } = useThemedStyles(createStyles);
  return (
    <View style={styles.tabsRow}>
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          style={[styles.tabBtn, selected === category && styles.tabBtnActive]}
          onPress={() => onSelect(category)}
        >
          <Text style={styles.tabText}>{category}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    tabsRow: { flexDirection: 'row', gap: 14, marginVertical: 14 },
    tabBtn: { flex: 1, borderRadius: 20, paddingVertical: 8, alignItems: 'center', borderWidth: 1, backgroundColor: theme.card, borderColor: theme.border },
    tabBtnActive: { backgroundColor: theme.primaryLight, borderColor: theme.primary },
    tabText: { fontSize: 12, fontWeight: '600', color: theme.primary },
  });
