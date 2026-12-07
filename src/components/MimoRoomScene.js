import React, { useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';
import { MimoAvatar } from './MimoAvatar';

// Cuarto de la mascota. Muestra las decoraciones equipadas o las de la vista previa de la tienda.
export const MimoRoomScene = ({ previewDecors = undefined }) => {
  const { theme, darkMode, equippedDecors } = useContext(AppContext);
  const activeDecors = previewDecors !== undefined ? previewDecors : equippedDecors || [];
  const hasDecor = (id) => activeDecors.includes(id);

  // Renderizamos la escena de la habitación con elementos decorativos según los artículos activos. Se ajusta el estilo y la posición de los elementos según el tema y el modo oscuro.
  return (
    <View style={[styles.roomScene, { backgroundColor: darkMode ? '#241D33' : '#EFE6FA', borderColor: theme.border }]}>
      <View style={styles.wallArea}>
        <View style={[styles.windowFrame, { backgroundColor: darkMode ? '#14192D' : '#BCE0FD' }]}>
          <Ionicons name={darkMode ? 'moon' : 'sunny'} size={20} color={darkMode ? '#F1C40F' : '#F39C12'} />
          <View style={styles.windowCrossH} />
          <View style={styles.windowCrossV} />
        </View>

        {hasDecor('dec_5') && (
          <View style={styles.artFrameOuter}>
            <View style={styles.artCanvas}>
              <View style={styles.artSun} />
              <View style={styles.artMountain} />
            </View>
          </View>
        )}

        <View style={styles.shelfContainer}>
          <View style={styles.shelfItemsRow}>
            {hasDecor('dec_0') && (
              <View style={styles.flowerPotGroup}>
                <View style={styles.flowerHead}>
                  <View style={styles.flowerCenter} />
                </View>
                <View style={styles.flowerStem} />
                <View style={styles.terracottaPot} />
              </View>
            )}
            <View style={styles.booksGroup}>
              <View style={[styles.miniBook, { backgroundColor: '#A888C9', height: 22 }]} />
              <View style={[styles.miniBook, { backgroundColor: '#F5B06B', height: 18 }]} />
            </View>
          </View>
          <View style={styles.woodShelfPlank} />
        </View>
      </View>

      <View style={[styles.baseboard, { backgroundColor: darkMode ? '#332947' : '#DFCEF2' }]} />

      <View style={[styles.floorArea, { backgroundColor: darkMode ? '#3D2E28' : '#E8C39E' }]}>
        <View style={[styles.floorPlankLine, { top: 24, backgroundColor: darkMode ? '#2E221D' : '#D6AE87' }]} />
        <View style={[styles.floorPlankLine, { top: 52, backgroundColor: darkMode ? '#2E221D' : '#D6AE87' }]} />

        {hasDecor('dec_2') && (
          <View style={styles.floorLampWrapper}>
            <View style={styles.lampGlow} />
            <View style={styles.lampShade}>
              <Ionicons name="moon" size={16} color="#FFF3CD" />
            </View>
            <View style={styles.lampPole} />
            <View style={styles.lampBase} />
          </View>
        )}

        {hasDecor('dec_1') && (
          <View style={styles.petBedWrapper}>
            <View style={styles.petBedRim}>
              <View style={styles.petBedCushion}>
                <View style={styles.petPillow} />
              </View>
            </View>
          </View>
        )}

        {hasDecor('dec_4') && (
          <View style={styles.cloudPoufWrapper}>
            <View style={styles.cloudPuffTopLeft} />
            <View style={styles.cloudPuffTopRight} />
            <View style={styles.cloudPoufBase} />
          </View>
        )}

        {hasDecor('dec_3') && (
          <View style={styles.zenPlantWrapper}>
            <View style={styles.zenLeafLeft} />
            <View style={styles.zenLeafCenter} />
            <View style={styles.zenLeafRight} />
            <View style={styles.zenPot} />
          </View>
        )}

        <View style={styles.petCenterStage}>
          <View style={styles.petGroundShadow} />
          <MimoAvatar size={128} transparentBg />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  roomScene: {
    height: 255,
    borderRadius: 22,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  wallArea: {
    height: 158,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 18,
    paddingTop: 16,
  },
  windowFrame: {
    width: 58,
    height: 58,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  windowCrossH: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.75)',
  },
  windowCrossV: {
    position: 'absolute',
    height: '100%',
    width: 2,
    backgroundColor: 'rgba(255,255,255,0.75)',
  },
  artFrameOuter: {
    width: 44,
    height: 38,
    backgroundColor: '#8D5524',
    padding: 3,
    borderRadius: 4,
    marginTop: 6,
    elevation: 2,
  },
  artCanvas: {
    flex: 1,
    backgroundColor: '#DFF9FB',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  artSun: {
    position: 'absolute',
    top: 4,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F1C40F',
  },
  artMountain: {
    width: 30,
    height: 18,
    backgroundColor: '#6AB04C',
    transform: [{ rotate: '45deg' }],
    marginBottom: -9,
    marginLeft: 3,
  },
  shelfContainer: {
    alignItems: 'center',
    marginTop: 12,
  },
  shelfItemsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: 6,
  },
  flowerPotGroup: {
    alignItems: 'center',
  },
  flowerHead: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FF7675',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flowerCenter: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#FFEAA7',
  },
  flowerStem: {
    width: 2.5,
    height: 6,
    backgroundColor: '#2ECC71',
  },
  terracottaPot: {
    width: 16,
    height: 12,
    backgroundColor: '#D35400',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  booksGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  miniBook: {
    width: 6,
    borderRadius: 1,
  },
  woodShelfPlank: {
    width: 72,
    height: 5,
    backgroundColor: '#A67B5B',
    borderRadius: 2,
  },
  baseboard: {
    height: 10,
    width: '100%',
  },
  floorArea: {
    flex: 1,
    width: '100%',
    position: 'relative',
  },
  floorPlankLine: {
    position: 'absolute',
    width: '100%',
    height: 1,
    opacity: 0.5,
  },
  petBedWrapper: {
    position: 'absolute',
    left: 14,
    bottom: 14,
    zIndex: 2,
  },
  petBedRim: {
    width: 74,
    height: 34,
    borderRadius: 18,
    backgroundColor: '#9B72CF',
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#7B52AB',
  },
  petBedCushion: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  petPillow: {
    width: 22,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#FFB8D0',
  },
  floorLampWrapper: {
    position: 'absolute',
    left: 24,
    bottom: 46,
    alignItems: 'center',
    zIndex: 1,
  },
  lampGlow: {
    position: 'absolute',
    top: -6,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(241, 196, 15, 0.25)',
  },
  lampShade: {
    width: 30,
    height: 24,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: '#5C3A7D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lampPole: {
    width: 4,
    height: 46,
    backgroundColor: '#8D5524',
  },
  lampBase: {
    width: 22,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8D5524',
  },
  cloudPoufWrapper: {
    position: 'absolute',
    right: 26,
    bottom: 12,
    width: 58,
    height: 28,
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 2,
  },
  cloudPoufBase: {
    width: 56,
    height: 20,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#D6EBFF',
  },
  cloudPuffTopLeft: {
    position: 'absolute',
    top: 2,
    left: 10,
    width: 20,
    height: 16,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  cloudPuffTopRight: {
    position: 'absolute',
    top: 4,
    right: 10,
    width: 18,
    height: 14,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
  },
  zenPlantWrapper: {
    position: 'absolute',
    right: 14,
    bottom: 42,
    alignItems: 'center',
    zIndex: 1,
  },
  zenLeafCenter: {
    width: 10,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#27AE60',
  },
  zenLeafLeft: {
    position: 'absolute',
    top: 6,
    left: -6,
    width: 9,
    height: 22,
    borderRadius: 5,
    backgroundColor: '#2ECC71',
    transform: [{ rotate: '-28deg' }],
  },
  zenLeafRight: {
    position: 'absolute',
    top: 6,
    right: -6,
    width: 9,
    height: 22,
    borderRadius: 5,
    backgroundColor: '#2ECC71',
    transform: [{ rotate: '28deg' }],
  },
  zenPot: {
    width: 24,
    height: 20,
    backgroundColor: '#E67E22',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    marginTop: -2,
  },
  petCenterStage: {
    position: 'absolute',
    bottom: 14,
    alignSelf: 'center',
    alignItems: 'center',
    zIndex: 4,
  },
  petGroundShadow: {
    position: 'absolute',
    bottom: 10,
    width: 74,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
  },
});
