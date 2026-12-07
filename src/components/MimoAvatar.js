import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';
import { LIGHT_COLORS } from '../theme/colors';

// Avatar de la mascota (perrito o criatura Mimo) dibujado con vistas. Muestra los accesorios equipados o los de la vista previa.
export const MimoAvatar = ({ size = 140, overrideType = null, previewAccessories = undefined, transparentBg = false }) => {
  const context = useContext(AppContext);
  const theme = context?.theme || LIGHT_COLORS;
  const currentPet = overrideType || context?.petType || 'Perrito';
  const activeList =
    previewAccessories !== undefined
      ? previewAccessories
      : context?.equippedAccessories || [];

      // Función auxiliar para verificar si un artículo (accesorio) está presente en la lista de artículos activos. Devuelve true si el artículo está activo, de lo contrario, devuelve false.
  const has = (id) => activeList.includes(id);
  const isDog = currentPet === 'Perrito';
  const s = size / 140;

  /* Renderiza los accesorios comunes sobre la cabeza, ojos, cuello y extras */
  const renderAccessories = (eyeTopOffset, headTopOffset, neckBottomOffset) => (
    <>
      {/* Moño Lila en orejita */}
      {has('acc_0') && (
        <View style={{ position: 'absolute', top: (headTopOffset - 4) * s, right: 20 * s, transform: [{ rotate: '20deg' }], zIndex: 6 }}>
          <MaterialCommunityIcons name="bow-tie" size={30 * s} color="#E84393" />
        </View>
      )}

      {/* Lentes Cool negros */}
      {has('acc_1') && (
        <View style={[styles.glassesFrame, { top: eyeTopOffset * s, width: 66 * s, zIndex: 6 }]}>
          <View style={[styles.glassesLens, { width: 25 * s, height: 17 * s, borderRadius: 6 * s, borderWidth: 2 * s }]}>
            <View style={[styles.lensGlare, { width: 8 * s, height: 2.5 * s }]} />
          </View>
          <View style={[styles.glassesBridge, { width: 8 * s, height: 3 * s }]} />
          <View style={[styles.glassesLens, { width: 25 * s, height: 17 * s, borderRadius: 6 * s, borderWidth: 2 * s }]}>
            <View style={[styles.lensGlare, { width: 8 * s, height: 2.5 * s }]} />
          </View>
        </View>
      )}

      {/* Lentes Corazón rosas */}
      {has('acc_6') && (
        <View style={[styles.glassesFrame, { top: (eyeTopOffset - 3) * s, width: 66 * s, zIndex: 6 }]}>
          <Ionicons name="heart" size={26 * s} color="#FF4D8D" />
          <View style={{ width: 6 * s, height: 3 * s, backgroundColor: '#FF4D8D', marginHorizontal: -3 * s }} />
          <Ionicons name="heart" size={26 * s} color="#FF4D8D" />
        </View>
      )}

      {/* Gorra Sport con visera */}
      {has('acc_7') && (
        <View style={{ position: 'absolute', top: (headTopOffset - 14) * s, alignItems: 'center', zIndex: 6 }}>
          <View style={{ width: 54 * s, height: 20 * s, borderTopLeftRadius: 27 * s, borderTopRightRadius: 27 * s, backgroundColor: '#6C5CE7', borderWidth: 1.5, borderColor: '#4834D4' }} />
          <View style={{ width: 64 * s, height: 7 * s, borderRadius: 4 * s, backgroundColor: '#A29BFE', marginTop: -2 * s, marginLeft: 8 * s }} />
        </View>
      )}

      {/* Sombrero Vaquero / Explorador */}
      {has('acc_9') && (
        <View style={{ position: 'absolute', top: (headTopOffset - 16) * s, alignItems: 'center', zIndex: 6 }}>
          <View style={{ width: 42 * s, height: 18 * s, borderTopLeftRadius: 14 * s, borderTopRightRadius: 14 * s, backgroundColor: '#8D5524', borderWidth: 1.5, borderColor: '#5D3A1A' }} />
          <View style={{ width: 44 * s, height: 4 * s, backgroundColor: '#F1C40F', marginTop: -4 * s }} />
          <View style={{ width: 78 * s, height: 8 * s, borderRadius: 10 * s, backgroundColor: '#A66E38', borderWidth: 1.5, borderColor: '#5D3A1A' }} />
        </View>
      )}

      {/* Corona Real */}
      {has('acc_4') && (
        <View style={{ position: 'absolute', top: (headTopOffset - 22) * s, zIndex: 6 }}>
          <MaterialCommunityIcons name="crown" size={34 * s} color="#F1C40F" />
        </View>
      )}

      {/* Audífonos Gamer */}
      {has('acc_10') && (
        <View style={{ position: 'absolute', top: (headTopOffset - 6) * s, width: 92 * s, height: 46 * s, alignItems: 'center', zIndex: 6 }}>
          <View style={{ width: 84 * s, height: 42 * s, borderTopLeftRadius: 42 * s, borderTopRightRadius: 42 * s, borderWidth: 4 * s, borderBottomWidth: 0, borderColor: '#2D3436' }} />
          <View style={{ position: 'absolute', left: 0, bottom: 2 * s, width: 13 * s, height: 22 * s, borderRadius: 6 * s, backgroundColor: '#00CEC9', borderWidth: 1.5, borderColor: '#2D3436' }} />
          <View style={{ position: 'absolute', right: 0, bottom: 2 * s, width: 13 * s, height: 22 * s, borderRadius: 6 * s, backgroundColor: '#00CEC9', borderWidth: 1.5, borderColor: '#2D3436' }} />
        </View>
      )}

      {/* Collar Corazón */}
      {has('acc_3') && (
        <View style={[styles.collar, { width: 48 * s, height: 9 * s, bottom: neckBottomOffset * s, zIndex: 6 }]}>
          <View style={{ marginTop: 6 * s }}>
            <Ionicons name="heart" size={16 * s} color="#FF4757" />
          </View>
        </View>
      )}

      {/* Corbata Elegante */}
      {has('acc_8') && (
        <View style={{ position: 'absolute', bottom: (neckBottomOffset - 16) * s, alignItems: 'center', zIndex: 6 }}>
          <View style={{ width: 46 * s, height: 6 * s, borderRadius: 3 * s, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DFE6E9' }} />
          <View style={{ width: 10 * s, height: 8 * s, borderRadius: 3 * s, backgroundColor: '#D63031', marginTop: -2 * s }} />
          <View style={{ width: 12 * s, height: 18 * s, backgroundColor: '#FF7675', borderBottomLeftRadius: 6 * s, borderBottomRightRadius: 6 * s, borderWidth: 1, borderColor: '#D63031' }} />
        </View>
      )}

      {/* Estrella dorada */}
      {has('acc_2') && (
        <View style={{ position: 'absolute', top: 12 * s, left: 16 * s, zIndex: 6 }}>
          <Ionicons name="star" size={24 * s} color="#F1C40F" />
        </View>
      )}

      {/* Brillos mágicos */}
      {has('acc_5') && (
        <>
          <Ionicons name="sparkles" size={20 * s} color="#F1C40F" style={{ position: 'absolute', bottom: 26 * s, right: 12 * s, zIndex: 6 }} />
          <Ionicons name="sparkles" size={16 * s} color="#F1C40F" style={{ position: 'absolute', top: 36 * s, left: 10 * s, zIndex: 6 }} />
        </>
      )}
    </>
  );

  // Renderizamos el avatar del Mimo o Perrito con sus accesorios según el tipo de mascota y los accesorios activos. Se ajusta el tamaño y la posición de los elementos según el tamaño especificado.
  return (
    <View
      style={[
        styles.avatarCircle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: transparentBg ? 'transparent' : theme.primaryLight,
        },
      ]}
    >
      {isDog ? (
        <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
          {/* Orejas caídas */}
          <View style={[styles.dogEarLeft, { width: 28 * s, height: 52 * s, borderRadius: 15 * s, top: 34 * s, left: 20 * s }]} />
          <View style={[styles.dogEarRight, { width: 28 * s, height: 52 * s, borderRadius: 15 * s, top: 34 * s, right: 20 * s }]} />

          {/* Cabeza */}
          <View style={[styles.dogHead, { width: 78 * s, height: 70 * s, borderRadius: 38 * s, top: 26 * s }]}>
            <View style={[styles.cheek, { width: 12 * s, height: 7 * s, borderRadius: 6 * s, top: 34 * s, left: 10 * s }]} />
            <View style={[styles.cheek, { width: 12 * s, height: 7 * s, borderRadius: 6 * s, top: 34 * s, right: 10 * s }]} />

            <View style={[styles.eyesRow, { top: 22 * s, width: 44 * s }]}>
              <View style={[styles.eye, { width: 9 * s, height: 9 * s, borderRadius: 4.5 * s }]}>
                <View style={[styles.eyeShine, { width: 3.5 * s, height: 3.5 * s }]} />
              </View>
              <View style={[styles.eye, { width: 9 * s, height: 9 * s, borderRadius: 4.5 * s }]}>
                <View style={[styles.eyeShine, { width: 3.5 * s, height: 3.5 * s }]} />
              </View>
            </View>

            <View style={[styles.muzzle, { width: 36 * s, height: 23 * s, borderRadius: 12 * s, bottom: 9 * s }]}>
              <View style={[styles.nose, { width: 13 * s, height: 8 * s, borderRadius: 5 * s, top: 3 * s }]} />
              <Text style={{ fontSize: 10 * s, color: '#5D4037', fontWeight: 'bold', marginTop: 6 * s }}>ω</Text>
            </View>
          </View>

          {/* Cuerpito */}
          <View style={[styles.dogBody, { width: 54 * s, height: 36 * s, borderRadius: 19 * s, bottom: 14 * s }]}>
            <View style={[styles.bellyPatch, { width: 28 * s, height: 22 * s, borderRadius: 14 * s, top: 6 * s }]} />
            <View style={[styles.paw, { width: 15 * s, height: 12 * s, borderRadius: 7 * s, left: 5 * s, bottom: -3 * s }]} />
            <View style={[styles.paw, { width: 15 * s, height: 12 * s, borderRadius: 7 * s, right: 5 * s, bottom: -3 * s }]} />
          </View>

          {renderAccessories(43, 25, 43)}
        </View>
      ) : (
        /* Criatura Mimo ilustrada */
        <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
          <View style={[styles.mimoBlob, { width: 82 * s, height: 76 * s, borderRadius: 40 * s }]}>
            <MaterialCommunityIcons name="sprout" size={30 * s} color="#2ECC71" style={{ position: 'absolute', top: -21 * s }} />
            <View style={[styles.cheek, { width: 12 * s, height: 7 * s, borderRadius: 6 * s, top: 38 * s, left: 12 * s }]} />
            <View style={[styles.cheek, { width: 12 * s, height: 7 * s, borderRadius: 6 * s, top: 38 * s, right: 12 * s }]} />
            <View style={[styles.eyesRow, { top: 26 * s, width: 42 * s }]}>
              <View style={[styles.eye, { width: 9 * s, height: 9 * s, borderRadius: 4.5 * s }]}>
                <View style={[styles.eyeShine, { width: 3.5 * s, height: 3.5 * s }]} />
              </View>
              <View style={[styles.eye, { width: 9 * s, height: 9 * s, borderRadius: 4.5 * s }]}>
                <View style={[styles.eyeShine, { width: 3.5 * s, height: 3.5 * s }]} />
              </View>
            </View>
            <Text style={{ fontSize: 13 * s, color: theme.primary, fontWeight: 'bold', marginTop: 24 * s }}>‿</Text>
          </View>

          {renderAccessories(53, 30, 28)}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  avatarCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    overflow: 'hidden',
  },
  dogEarLeft: {
    position: 'absolute',
    backgroundColor: '#7A4922',
    transform: [{ rotate: '18deg' }],
  },
  dogEarRight: {
    position: 'absolute',
    backgroundColor: '#7A4922',
    transform: [{ rotate: '-18deg' }],
  },
  dogHead: {
    position: 'absolute',
    backgroundColor: '#E5B273',
    alignItems: 'center',
    zIndex: 2,
    borderWidth: 1.5,
    borderColor: '#B87D3E',
  },
  cheek: {
    position: 'absolute',
    backgroundColor: '#F48FB1',
    opacity: 0.65,
  },
  eyesRow: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  eye: {
    backgroundColor: '#2D3436',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeShine: {
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
    position: 'absolute',
    top: 1.5,
    left: 1.5,
  },
  muzzle: {
    position: 'absolute',
    backgroundColor: '#FFF5E6',
    alignItems: 'center',
  },
  nose: {
    position: 'absolute',
    backgroundColor: '#2D3436',
  },
  dogBody: {
    position: 'absolute',
    backgroundColor: '#E5B273',
    borderWidth: 1.5,
    borderColor: '#B87D3E',
    alignItems: 'center',
    zIndex: 1,
  },
  bellyPatch: {
    backgroundColor: '#FFF5E6',
  },
  paw: {
    position: 'absolute',
    backgroundColor: '#FFF5E6',
    borderWidth: 1,
    borderColor: '#B87D3E',
  },
  glassesFrame: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassesLens: {
    backgroundColor: '#1E272E',
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lensGlare: {
    backgroundColor: 'rgba(255,255,255,0.45)',
    borderRadius: 2,
    transform: [{ rotate: '-25deg' }],
  },
  glassesBridge: {
    backgroundColor: '#000000',
  },
  collar: {
    position: 'absolute',
    backgroundColor: '#8E67B2',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mimoBlob: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#8E67B2',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
