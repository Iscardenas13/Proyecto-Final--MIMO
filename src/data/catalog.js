// Catálogo de la tienda. `slot` define la zona del cuerpo para combinar accesorios sin que se tapen.
export const CATEGORY_ACCESSORIES = 'Accesorios';
export const CATEGORY_DECOR = 'Decoración';

export const CATALOG_ITEMS = [
  { id: 'acc_0', category: CATEGORY_ACCESSORIES, slot: 'ear', name: 'Moño Lila', price: 120, icon: 'ribbon-outline' },
  { id: 'acc_1', category: CATEGORY_ACCESSORIES, slot: 'eyes', name: 'Lentes Cool', price: 150, icon: 'glasses-outline' },
  { id: 'acc_6', category: CATEGORY_ACCESSORIES, slot: 'eyes', name: 'Lentes Corazón', price: 170, icon: 'heart-circle-outline' },
  { id: 'acc_7', category: CATEGORY_ACCESSORIES, slot: 'head', name: 'Gorra Sport', price: 160, icon: 'baseball-outline' },
  { id: 'acc_9', category: CATEGORY_ACCESSORIES, slot: 'head', name: 'Sombrero', price: 220, icon: 'happy-outline' },
  { id: 'acc_4', category: CATEGORY_ACCESSORIES, slot: 'head', name: 'Corona Real', price: 250, icon: 'trophy-outline' },
  { id: 'acc_10', category: CATEGORY_ACCESSORIES, slot: 'head', name: 'Audífonos', price: 240, icon: 'headset-outline' },
  { id: 'acc_3', category: CATEGORY_ACCESSORIES, slot: 'neck', name: 'Collar Corazón', price: 180, icon: 'heart-outline' },
  { id: 'acc_8', category: CATEGORY_ACCESSORIES, slot: 'neck', name: 'Corbata', price: 190, icon: 'shirt-outline' },
  { id: 'acc_2', category: CATEGORY_ACCESSORIES, slot: 'extra', name: 'Estrella', price: 200, icon: 'star-outline' },
  { id: 'acc_5', category: CATEGORY_ACCESSORIES, slot: 'extra', name: 'Brillos', price: 300, icon: 'sparkles-outline' },

  { id: 'dec_0', category: CATEGORY_DECOR, name: 'Maceta Flor', price: 100, icon: 'flower-outline' },
  { id: 'dec_1', category: CATEGORY_DECOR, name: 'Camita Suave', price: 220, icon: 'bed-outline' },
  { id: 'dec_2', category: CATEGORY_DECOR, name: 'Lámpara Luna', price: 190, icon: 'moon-outline' },
  { id: 'dec_3', category: CATEGORY_DECOR, name: 'Planta Zen', price: 140, icon: 'leaf-outline' },
  { id: 'dec_4', category: CATEGORY_DECOR, name: 'Cojín Nube', price: 160, icon: 'cloud-outline' },
  { id: 'dec_5', category: CATEGORY_DECOR, name: 'Cuadro Arte', price: 210, icon: 'image-outline' },
];

export const findItem = (id) => CATALOG_ITEMS.find((item) => item.id === id);
