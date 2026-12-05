import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { AppContext } from '../context/AppContext';

// Componente MimoInput que representa un campo de entrada de texto con estilo personalizado. Permite ingresar texto, mostrar un ícono de contraseña y manejar cambios en el valor del campo.
export const MimoAvatar = ({ size = 140, overrideType = null, previewAccessories = undefined, transparentBg = false }) => {
  const context = useContext(AppContext);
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
          backgroundColor: transparentBg ? 'transparent' : COLORS.primaryLight,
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
            <Text style={{ fontSize: 13 * s, color: COLORS.primary, fontWeight: 'bold', marginTop: 24 * s }}>‿</Text>
          </View>

          {renderAccessories(53, 30, 28)}
        </View>
      )}
    </View>
  );
};

/* Escenario ilustrado con perspectiva de habitación */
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

// Botón primario reutilizable con estilo personalizado. Permite mostrar un título y un ícono opcional, y manejar la acción al presionar el botón.

export const PrimaryButton = ({ title, onPress, style, icon }) => (
  <TouchableOpacity style={[styles.primaryBtn, style]} onPress={onPress} activeOpacity={0.8}>
    <Text style={styles.primaryBtnText}>{title}</Text>
    {icon && <Ionicons name={icon} size={18} color={COLORS.white} style={{ marginLeft: 8 }} />}
  </TouchableOpacity>
);

// Componente de entrada de texto reutilizable con estilo personalizado. Permite ingresar texto, mostrar un ícono de contraseña y manejar cambios en el valor del campo.
export const MimoInput = ({ label, placeholder, value, onChangeText, isPassword = false, rightIcon, keyboardType = 'default' }) => {
  const [hidden, setHidden] = useState(isPassword);

  // Renderizamos el campo de entrada de texto con su etiqueta, ícono y funcionalidad de ocultar/mostrar contraseña si es necesario. Se ajusta el estilo según las propiedades proporcionadas.
  return (
    <View style={styles.inputWrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.secondary}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
        {isPassword ? (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={COLORS.primary} />
          </TouchableOpacity>
        ) : rightIcon ? (
          <Ionicons name={rightIcon} size={18} color={COLORS.primary} />
        ) : null}
      </View>
    </View>
  );
};

// Estilos para los componentes MimoAvatar, MimoRoomScene, PrimaryButton y MimoInput. Se definen estilos para la apariencia visual de los elementos, incluyendo colores, tamaños, posiciones y bordes.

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
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    height: 46,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    elevation: 2,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  inputWrapper: {
    width: '100%',
    marginBottom: 14,
  },
  label: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 5,
    marginLeft: 8,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 25,
    height: 44,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  input: {
    flex: 1,
    color: COLORS.textDark,
    fontSize: 14,
  },
});