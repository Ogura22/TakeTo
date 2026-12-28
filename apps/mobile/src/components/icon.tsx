import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import { Platform, Text } from 'react-native';

type SymbolName = ComponentProps<typeof SymbolView>['name'];

// Nome do ícone no iOS (SF Symbols) e no Android/web (Material Symbols).
const ICONS = {
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  filters: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  pin: { ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' },
  chevronDown: { ios: 'chevron.down', android: 'expand_more', web: 'expand_more' },
  heart: { ios: 'heart', android: 'favorite', web: 'favorite' },
  heartFill: { ios: 'heart.fill', android: 'favorite', web: 'favorite' },
  star: { ios: 'star.fill', android: 'star', web: 'star' },
  shield: { ios: 'checkmark.shield.fill', android: 'verified_user', web: 'verified_user' },
  bolt: { ios: 'bolt.fill', android: 'bolt', web: 'bolt' },
  verified: { ios: 'checkmark.seal.fill', android: 'verified', web: 'verified' },
  truck: { ios: 'shippingbox.fill', android: 'local_shipping', web: 'local_shipping' },
  explore: { ios: 'safari', android: 'explore', web: 'explore' },
  add: { ios: 'plus.circle', android: 'add_circle', web: 'add_circle' },
  calendar: { ios: 'calendar', android: 'calendar_month', web: 'calendar_month' },
  chat: { ios: 'bubble.left.and.bubble.right', android: 'chat', web: 'chat' },
} satisfies Record<string, SymbolName>;

// Material Symbols vem só contornado no expo-symbols; os ícones que precisam
// aparecer preenchidos usam um caractere fora do iOS.
const FILLED_GLYPHS: Partial<Record<keyof typeof ICONS, string>> = {
  heartFill: '♥',
  star: '★',
};

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 18, color }: { name: IconName; size?: number; color: string }) {
  const glyph = FILLED_GLYPHS[name];
  if (glyph && Platform.OS !== 'ios') {
    return (
      <Text style={{ fontSize: size, lineHeight: size * 1.1, color }} accessible={false}>
        {glyph}
      </Text>
    );
  }
  return <SymbolView name={ICONS[name]} size={size} tintColor={color} />;
}
