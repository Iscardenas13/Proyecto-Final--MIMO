import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MimoAvatar, MimoRoomScene, PrimaryButton } from '../../components/MimoComponents';
import { AppContext, CATALOG_ITEMS } from '../../context/AppContext';

//exportamos la pantalla de TiendaScreen, que permite al usuario comprar accesorios y decoraciones para su mascota usando monedas ganadas al completar hábitos.

export default function TiendaScreen() {
  const {
    coins,
    purchasedItems,
    buyItem,
    equippedAccessories,
    equippedDecors,
    theme,
  } = useContext(AppContext);

  // Estado local para la pestaña seleccionada (Accesorios o Decoración) y el artículo activo seleccionado en la tienda.

  const [tab, setTab] = useState('Accesorios');
  const [selectedId, setSelectedId] = useState('acc_0');

  const catalog = CATALOG_ITEMS.filter((i) => i.category === tab);
  const activeItem = catalog.find((i) => i.id === selectedId) || catalog[0];
  const currentAccessories = equippedAccessories || [];
  const currentDecors = equippedDecors || [];

  // Función para manejar la compra de un artículo, mostrando alertas según el resultado de la compra (ya adquirido, fondos insuficientes o compra exitosa).

  const handleBuy = () => {
    const res = buyItem(activeItem);
    if (!res.ok && res.reason === 'owned') {
      Alert.alert('Ya lo tienes', `Ya compraste "${activeItem.name}". Puedes activarlo o quitarlo en Personalizar.`);
      return;
    }
    if (!res.ok && res.reason === 'funds') {
      Alert.alert('Monedas insuficientes', 'Completa más hábitos para ganar monedas.');
      return;
    }
    Alert.alert('¡Compra exitosa!', `Has adquirido "${activeItem.name}" y ya está equipado en el espacio de tu mascota.`);
  };

  // Renderizamos la pantalla de TiendaScreen, que incluye el saldo de monedas, la vista previa dinámica del avatar o cuarto según la pestaña, una lista de artículos disponibles para comprar y un botón para realizar la compra.

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.topHeader}>
        <Text style={[styles.title, { color: theme.primary }]}>Tienda</Text>
        <View style={[styles.coinBadge, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="logo-usd" size={15} color="#F1C40F" />
          <Text style={[styles.coins, { color: theme.primary }]}>{coins}</Text>
        </View>
      </View>

      {/* Vista previa dinámica: Avatar en Accesorios / Cuarto en Decoración */}
      {tab === 'Accesorios' ? (
        <MimoAvatar
          size={145}
          previewAccessories={Array.from(new Set([...currentAccessories, activeItem.id]))}
        />
      ) : (
        <MimoRoomScene
          previewDecors={Array.from(new Set([...currentDecors, activeItem.id]))}
        />
      )}

      <View style={styles.tabsRow}>
        {['Accesorios', 'Decoracion'].map((t) => (
          <TouchableOpacity
            key={t}
            style={[
              styles.tabBtn,
              { backgroundColor: theme.card, borderColor: theme.border },
              tab === t && { backgroundColor: theme.primaryLight, borderColor: theme.primary },
            ]}
            onPress={() => {
              setTab(t);
              const first = CATALOG_ITEMS.find((i) => i.category === t);
              if (first) setSelectedId(first.id);
            }}
          >
            <Text style={[styles.tabText, { color: theme.primary }]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Lista de artículos disponibles en la tienda según la categoría seleccionada, mostrando si ya están adquiridos o el precio para comprarlos. */}

      <View style={[styles.gridBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {catalog.map((item) => {
          const isSelected = activeItem.id === item.id;
          const isOwned = purchasedItems.includes(item.id);
          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.itemCard,
                { borderColor: theme.border },
                isSelected && { borderColor: theme.success, borderWidth: 1.8 },
              ]}
              onPress={() => setSelectedId(item.id)}
            >
              <Ionicons name={item.icon} size={26} color={theme.primary} />
              <Text style={[styles.itemName, { color: theme.primary }]}>{item.name}</Text>
              <Text style={[styles.itemPrice, { color: isOwned ? theme.success : theme.secondary }]}>
                {isOwned ? 'En tu Closet ✓' : `$${item.price}`}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Botón para comprar el artículo activo seleccionado, mostrando el precio o indicando que ya fue adquirido. */}

      <PrimaryButton
        title={purchasedItems.includes(activeItem.id) ? 'Ya adquirido ✓' : `Comprar ($${activeItem.price})`}
        onPress={handleBuy}
        style={{ width: '68%', alignSelf: 'center', marginTop: 18, height: 42 }}
      />
      <Text style={[styles.footerNote, { color: theme.secondary }]}>Recuerda que ganas monedas cuidándote...</Text>
    </ScrollView>
  );
}

// Estilos para la pantalla de TiendaScreen.

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, paddingTop: 48 },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 20, fontWeight: 'bold' },
  coinBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 16, borderWidth: 1, gap: 4 },
  coins: { fontSize: 16, fontWeight: 'bold' },
  tabsRow: { flexDirection: 'row', gap: 14, marginVertical: 16 },
  tabBtn: { flex: 1, borderRadius: 20, paddingVertical: 8, alignItems: 'center', borderWidth: 1 },
  tabText: { fontSize: 12, fontWeight: '600' },
  gridBox: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', borderRadius: 16, padding: 14, borderWidth: 1, gap: 10 },
  itemCard: { width: '47%', borderRadius: 12, borderWidth: 1, paddingVertical: 12, alignItems: 'center' },
  itemName: { fontSize: 12, fontWeight: '600', marginTop: 6 },
  itemPrice: { fontSize: 12, fontWeight: 'bold', marginTop: 3 },
  footerNote: { fontSize: 11, textAlign: 'center', marginTop: 14, fontFamily: 'monospace' },
});