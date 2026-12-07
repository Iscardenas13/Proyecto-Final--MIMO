import { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';

// Devuelve el tema actual y los estilos de la pantalla construidos con ese tema.
// `createStyles` debe definirse fuera del componente: (theme) => StyleSheet.create({...}).
export function useThemedStyles(createStyles) {
  const { theme } = useContext(AppContext);
  const styles = useMemo(() => createStyles(theme), [theme, createStyles]);
  return { theme, styles };
}
