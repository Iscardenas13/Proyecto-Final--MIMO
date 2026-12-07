import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MimoAvatar, MimoRoomScene, PrimaryButton, CategoryTabs } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';
import { CATALOG_ITEMS, CATEGORY_ACCESSORIES, CATEGORY_DECOR } from '../../data/catalog';

const CATEGORIES = [CATEGORY_ACCESSORIES, CATEGORY_DECOR];

// Tienda: se compran accesorios y decoraciones con las monedas ganadas al cuidarse.
export default function TiendaScreen() {
  const { coins, purchasedItems, buyItem, equippedAccessories, equippedDecors } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);
  const [tab, setTab] = useState(CATEGORY_ACCESSORIES);
  const [selectedId, setSelectedId] = useState('acc_0');

  const catalog = CATALOG_ITEMS.filter((i) => i.category === tab);
  const activeItem = catalog.find((i) => i.id === selectedId) || catalog[0];
  const isActiveOwned = purchasedItems.includes(activeItem.id);

  const handleTabChange = (category) => {
    setTab(category);
    const first = CATALOG_ITEMS.find((i) => i.category === category);
    if (first) setSelectedId(first.id);
  };

  const handleBuy = () => {
    const result = buyItem(activeItem);
    if (!result.ok && result.reason === 'owned') {
      showAlert('Ya lo tienes', `Ya compraste "${activeItem.name}". Puedes activarlo o quitarlo en Personalizar.`);
      return;
    }
    if (!result.ok && result.reason === 'funds') {
      showAlert('Monedas insuficientes', 'Completa más hábitos para ganar monedas.');
      return;
    }
    showAlert('¡Compra exitosa!', `Has adquirido "${activeItem.name}" y ya está equipado en el espacio de tu mascota.`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topHeader}>
        <Text style={styles.title}>Tienda</Text>
        <View style={styles.coinBadge}>
          <Ionicons name="logo-usd" size={15} color="#F1C40F" />
          <Text style={styles.coins}>{coins}</Text>
        </View>
      </View>

      {/* Vista previa: la mascota con accesorios o el cuarto con decoraciones */}
      {tab === CATEGORY_ACCESSORIES ? (
        <MimoAvatar size={145} previewAccessories={Array.from(new Set([...equippedAccessories, activeItem.id]))} />
      ) : (
        <MimoRoomScene previewDecors={Array.from(new Set([...equippedDecors, activeItem.id]))} />
      )}

      <CategoryTabs categories={CATEGORIES} selected={tab} onSelect={handleTabChange} />

      <View style={styles.gridBox}>
        {catalog.map((item) => {
          const isSelected = activeItem.id === item.id;
          const isOwned = purchasedItems.includes(item.id);
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.itemCard, isSelected && { borderColor: theme.success, borderWidth: 1.8 }]}
              onPress={() => setSelectedId(item.id)}
            >
              <Ionicons name={item.icon} size={26} color={theme.primary} />
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={[styles.itemPrice, { color: isOwned ? theme.success : theme.secondary }]}>
                {isOwned ? 'En tu closet ✓' : `$${item.price}`}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <PrimaryButton
        title={isActiveOwned ? 'Ya adquirido ✓' : `Comprar ($${activeItem.price})`}
        onPress={handleBuy}
        style={{ width: '68%', alignSelf: 'center', marginTop: 18, height: 42 }}
      />
      <Text style={styles.footerNote}>Recuerda que ganas monedas cuidándote...</Text>
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 24, paddingTop: 48 },
    topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    title: { fontSize: 20, fontWeight: 'bold', color: theme.primary },
    coinBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.card, borderColor: theme.border, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 16, borderWidth: 1, gap: 4 },
    coins: { fontSize: 16, fontWeight: 'bold', color: theme.primary },
    gridBox: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', backgroundColor: theme.card, borderColor: theme.border, borderRadius: 16, padding: 14, borderWidth: 1, gap: 10 },
    itemCard: { width: '47%', borderRadius: 12, borderWidth: 1, borderColor: theme.border, paddingVertical: 12, alignItems: 'center' },
    itemName: { fontSize: 12, fontWeight: '600', marginTop: 6, color: theme.primary },
    itemPrice: { fontSize: 12, fontWeight: 'bold', marginTop: 3 },
    footerNote: { fontSize: 11, textAlign: 'center', marginTop: 14, color: theme.secondary },
  });
