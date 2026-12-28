import { Platform, useWindowDimensions } from 'react-native';

/** Largura máxima do conteúdo em telas grandes. */
export const MAX_CONTENT_WIDTH = 1280;
/** Margem lateral das telas (a mesma do layout de celular). */
export const PAGE_PADDING = 20;
/** Espaço entre os cards na grade. */
export const GRID_GAP = 20;

export function useResponsive() {
  const { width } = useWindowDimensions();

  // Barra de navegação no topo só na web com janela larga (PC, tablet deitado).
  // No app nativo a navegação é sempre a barra de abas do sistema.
  const topNav = Platform.OS === 'web' && width >= 768;

  const columns = width >= 1280 ? 4 : width >= 960 ? 3 : width >= 640 ? 2 : 1;
  const frameWidth = Math.min(width, MAX_CONTENT_WIDTH);
  const contentWidth = frameWidth - PAGE_PADDING * 2;
  const cardWidth = (contentWidth - GRID_GAP * (columns - 1)) / columns;

  return { width, topNav, columns, frameWidth, cardWidth };
}
