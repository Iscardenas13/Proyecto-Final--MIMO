import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MimoAvatar, MimoRoomScene, MimoInput, PrimaryButton } from '../../components/MimoComponents';
import { AppContext, CATALOG_ITEMS } from '../../context/AppContext';

//exportamos la pantalla de PersonalizarScreen, que permite al usuario personalizar el nombre de su mascota y equipar accesorios o decoraciones compradas en la tienda.

export default function PersonalizarScreen({ navigation }) {
  const {
    petName, setPetName,
    purchasedItems,
    equippedAccessories, toggleAccessory,
    equippedDecors, toggleDecor,
    theme,
  } = useContext(AppContext);

  // Estado local para el nombre de la mascota y la pestaña seleccionada (Accesorios o Decoración)

  const [nameInput, setNameInput] = useState(petName);
  const [tab, setTab] = useState('Accesorios');

  // Todos los artículos que el usuario ya tiene/compró en esa categoría
  const ownedItems = CATALOG_ITEMS.filter(
    (item) => item.category === tab && purchasedItems.includes(item.id)
  );

  // Función para alternar el equipamiento de un artículo (accesorio o decoración) según la pestaña activa

  const handleToggleItem = (item) => {
    if (tab === 'Accesorios') {
      toggleAccessory(item.id);
    } else {
      toggleDecor(item.id);
    }
  };

  // Función para guardar los cambios de nombre de la mascota y mostrar una alerta de confirmación

  const handleSave = () => {
    if (nameInput.trim()) setPetName(nameInput.trim());
    Alert.alert('Guardado', `Los cambios de ${nameInput} se han guardado.`);
    navigation.goBack();
  };

  // Renderizamos la pantalla de PersonalizarScreen, que incluye el nombre editable de la mascota, la vista previa del avatar o cuarto según la pestaña, y una lista de artículos comprados para equipar.

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.primary }]}>Personalizar</Text>

      {/* Si estás en Accesorios muestra al perrito; si estás en Decoración muestra su cuarto */}
      {tab === 'Accesorios' ? (
        <MimoAvatar size={150} />
      ) : (
        <MimoRoomScene />
      )}

      <View style={{ marginTop: 16 }}>
        <MimoInput label="Nombre" value={nameInput} onChangeText={setNameInput} rightIcon="pencil-outline" />
      </View>

      <View style={styles.closetHeader}>
        <Text style={[styles.sectionTitle, { color: theme.primary }]}>Mi Closet ({ownedItems.length})</Text>
        <Text style={[styles.hintText, { color: theme.secondary }]}>Toca varios para combinar</Text>
      </View>

      <View style={styles.tabsRow}>
        {['Accesorios', 'Decoracion'].map((t) => (
          <TouchableOpacity
            key={t}
            style={[
              styles.tabBtn,
              { backgroundColor: theme.card, borderColor: theme.border },
              tab === t && { backgroundColor: theme.primaryLight, borderColor: theme.primary },
            ]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, { color: theme.primary }]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Lista de artículos comprados en la categoría seleccionada, con opción de equipar o desequipar */}

      <View style={[styles.closetBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {ownedItems.length === 0 ? (
          <Text style={{ color: theme.secondary, fontSize: 12, textAlign: 'center', paddingVertical: 10 }}>
            Aún no has comprado artículos aquí. ¡Visita la Tienda!
          </Text>
        ) : (
          ownedItems.map((item) => {
            const isEquipped =
              tab === 'Accesorios'
                ? equippedAccessories.includes(item.id)
                : equippedDecors.includes(item.id);

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.itemSlot,
                  { borderColor: theme.border },
                  isEquipped && { borderColor: theme.success, backgroundColor: theme.primaryLight, borderWidth: 2 },
                ]}
                onPress={() => handleToggleItem(item)}
              >
                <Ionicons name={item.icon} size={28} color={theme.primary} />
                <Text style={[styles.slotLabel, { color: theme.primary }]} numberOfLines={1}>
                  {item.name}
                </Text>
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

// Estilos para la pantalla de PersonalizarScreen.

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, paddingTop: 48 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 14 },
  closetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  hintText: { fontSize: 11 },
  tabsRow: { flexDirection: 'row', gap: 14, marginBottom: 14 },
  tabBtn: { flex: 1, borderRadius: 20, paddingVertical: 8, alignItems: 'center', borderWidth: 1 },
  tabText: { fontSize: 12, fontWeight: '600' },
  closetBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    gap: 10,
  },
  itemSlot: {
    width: '30%',
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  slotLabel: { fontSize: 10, fontWeight: '600', marginTop: 4, textAlign: 'center' },
  statusTag: { fontSize: 9, fontWeight: 'bold', marginTop: 2 },
});