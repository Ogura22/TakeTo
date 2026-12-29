import { STATUS_LABEL, formatItemPrice, formatRating, type BookingStatus, type Item } from '@taketo/shared';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Icon } from '@/components/icon';
import { ItemPhoto } from '@/components/ui';
import { colors, radius, shadow } from '@/constants/theme';

/** Linha compacta de um item: miniatura, título e uma linha de detalhe. */
export function ItemRow({
  item,
  subtitle,
  right,
  footer,
  onPress,
  style,
}: {
  item: Item;
  subtitle?: string;
  right?: ReactNode;
  /** Conteúdo extra abaixo do texto (ex.: selo de status). */
  footer?: ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const body = (
    <>
      <ItemPhoto item={item} size={30} style={styles.thumb} />
      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <View style={styles.meta}>
          <Icon name="star" size={11} color={colors.text} />
          <Text style={styles.metaText} numberOfLines={1}>
            {formatRating(item.rating)} · {item.neighborhood} · {item.owner.firstName}
          </Text>
        </View>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : (
          <Text style={styles.subtitle}>
            <Text style={styles.price}>{formatItemPrice(item, item.pricePerDayCents)}</Text> /dia
          </Text>
        )}
        {footer && <View style={styles.footer}>{footer}</View>}
      </View>
      {right}
    </>
  );

  if (!onPress) return <View style={[styles.row, style]}>{body}</View>;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, style, pressed && { opacity: 0.85 }]}>
      {body}
    </Pressable>
  );
}

const STATUS_COLORS: Record<BookingStatus, { bg: string; fg: string }> = {
  solicitada: { bg: '#FEF3C7', fg: '#92400E' },
  aceita: { bg: '#DBEAFE', fg: '#1E40AF' },
  paga: { bg: colors.brandSoft, fg: colors.brandText },
  retirada: { bg: '#EDE9FE', fg: '#5B21B6' },
  devolvida: { bg: '#E0F2FE', fg: '#075985' },
  concluida: { bg: '#F1F5F9', fg: '#334155' },
  cancelada: { bg: '#FEE2E2', fg: '#991B1B' },
  em_disputa: { bg: '#FFEDD5', fg: '#9A3412' },
};

export function StatusPill({ status }: { status: BookingStatus }) {
  const c = STATUS_COLORS[status];
  return (
    <View style={[styles.pill, { backgroundColor: c.bg }]}>
      <Text style={[styles.pillText, { color: c.fg }]}>{STATUS_LABEL[status]}</Text>
    </View>
  );
}

/** Caixa branca com cantos arredondados usada nas telas de detalhe. */
export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 10,
    ...shadow.soft,
  },
  thumb: { width: 72, height: 72, borderRadius: 14 },
  text: { flex: 1, gap: 3, minWidth: 0 },
  title: { fontSize: 15, fontWeight: '700', color: colors.text },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12.5, color: colors.textMuted, flexShrink: 1 },
  subtitle: { fontSize: 12.5, color: colors.textMuted },
  price: { fontSize: 15, fontWeight: '700', color: colors.text },
  footer: { marginTop: 4 },
  pill: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999 },
  pillText: { fontSize: 12, fontWeight: '700' },
  card: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: 18, ...shadow.card },
});
