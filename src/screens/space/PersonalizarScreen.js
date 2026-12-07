import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MimoAvatar, MimoRoomScene, MimoInput, PrimaryButton, CategoryTabs } from '../../components';
import { AppContext } from '../../context/AppContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { showAlert } from '../../utils/alerts';
import { CATALOG_ITEMS, CATEGORY_ACCESSORIES, CATEGORY_DECOR } from '../../data/catalog';

const CATEGORIES = [CATEGORY_ACCESSORIES, CATEGORY_DECOR];

// Personalizar: cambia el nombre de la mascota y equipa los artículos comprados en la tienda.
export default function PersonalizarScreen({ navigation }) {
  const {
    petName, setPetName, purchasedItems,
    equippedAccessories, toggleAccessory,
    equippedDecors, toggleDecor,
  } = useContext(AppContext);
  const { theme, styles } = useThemedStyles(createStyles);
  const [nameInput, setNameInput] = useState(petName);
  const [tab, setTab] = useState(CATEGORY_ACCESSORIES);

  const ownedItems = CATALOG_ITEMS.filter((item) => item.category === tab && purchasedItems.includes(item.id));

  const handleToggleItem = (item) => {
    if (tab === CATEGORY_ACCESSORIES) toggleAccessory(item.id);
    else toggleDecor(item.id);
  };

  const handleSave = () => {
    const name = nameInput.trim();
    if (!name) {
      showAlert('Falta el nombre', 'Tu mascota necesita un nombre.');
      return;
    }
    setPetName(name);
    showAlert('Guardado', `Los cambios de ${name} se han guardado.`);
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Personalizar</Text>

      {/* En Accesorios se ve la mascota; en Decoración, su cuarto */}
      {tab === CATEGORY_ACCESSORIES ? <MimoAvatar size={150} /> : <MimoRoomScene />}

      <View style={{ marginTop: 16 }}>
        <MimoInput label="Nombre" value={nameInput} onChangeText={setNameInput} rightIcon="pencil-outline" />
      </View>

      <View style={styles.closetHeader}>
        <Text style={styles.sectionTitle}>Mi closet ({ownedItems.length})</Text>
        <Text style={styles.hintText}>Toca varios para combinar</Text>
      </View>

      <CategoryTabs categories={CATEGORIES} selected={tab} onSelect={setTab} />

      <View style={styles.closetBox}>
        {ownedItems.length === 0 ? (
          <Text style={styles.emptyText}>Aún no has comprado artículos aquí. ¡Visita la tienda!</Text>
        ) : (
          ownedItems.map((item) => {
            const isEquipped = (tab === CATEGORY_ACCESSORIES ? equippedAccessories : equippedDecors).includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.itemSlot, isEquipped && styles.itemSlotEquipped]}
                onPress={() => handleToggleItem(item)}
              >
                <Ionicons name={item.icon} size={28} color={theme.primary} />
                <Text style={styles.slotLabel} numberOfLines={1}>{item.name}</Text>
                <Text style={[styles.statusTag, { color: isEquipped ? theme.success : theme.secondary }]}>
                  {isEquipped ? 'Puesto ✓' : 'Equipar'}
                </Text>
              </TouchableOpacity>
            );
          })
        )}
      </View>

      <PrimaryButton title="Guardar" onPress={handleSave} style={{ width: '55%', alignSelf: 'center', marginTop: 22, height: 42 }} />
    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: theme.background, padding: 24, paddingTop: 48 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 14, color: theme.primary },
    closetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: theme.primary },
    hintText: { fontSize: 11, color: theme.secondary },
    closetBox: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', backgroundColor: theme.card, borderColor: theme.border, borderRadius: 14, padding: 14, borderWidth: 1, gap: 10 },
    emptyText: { color: theme.secondary, fontSize: 12, textAlign: 'center', paddingVertical: 10, width: '100%' },
    itemSlot: { width: '30%', paddingVertical: 10, paddingHorizontal: 4, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: theme.border },
    itemSlotEquipped: { borderColor: theme.success, backgroundColor: theme.primaryLight, borderWidth: 2 },
    slotLabel: { fontSize: 10, fontWeight: '600', marginTop: 4, textAlign: 'center', color: theme.primary },
    statusTag: { fontSize: 9, fontWeight: 'bold', marginTop: 2 },
  });
