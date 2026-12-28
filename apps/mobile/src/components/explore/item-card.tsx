import { formatDistance, formatPrice, formatRating, type Item } from '@taketo/shared';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Icon } from '@/components/icon';
import { colors, radius, shadow, spacing } from '@/constants/theme';

type Props = {
  item: Item;
  emoji: string;
  saved: boolean;
  onToggleSave: () => void;
  onPress: () => void;
  /** Na grade (PC/tablet) a largura e as margens vêm de fora. */
  style?: StyleProp<ViewStyle>;
};

export function ItemCard({ item, emoji, saved, onToggleSave, onPress, style }: Props) {
  // Mouse em cima (só acontece na web): o card "sobe" um pouco.
  const [hovered, setHovered] = useState(false);
  const badge = item.insuranceIncluded
    ? { icon: 'shield' as const, label: 'Seguro incluso', color: '#2563EB' }
    : item.instantBook
      ? { icon: 'bolt' as const, label: 'Reserva imediata', color: '#F97316' }
      : null;

  const meta = [item.neighborhood, formatDistance(item.distanceKm), item.highlight]
    .filter(Boolean)
    .join(' · ');

  return (
    <View style={[styles.card, style, hovered && styles.hovered]}>
      <Pressable
        onPress={onPress}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        accessibilityRole="button"
        accessibilityLabel={`${item.title}, ${formatPrice(item.pricePerDayCents)} por dia, nota ${formatRating(item.rating)}`}
        style={({ pressed }) => pressed && styles.pressed}>
        <LinearGradient
          colors={item.placeholder}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.photo}>
          <Text style={styles.photoEmoji}>{emoji}</Text>

          {badge && (
            <View style={styles.badge}>
              <Icon name={badge.icon} size={12} color={badge.color} />
              <Text style={styles.badgeText}>{badge.label}</Text>
            </View>
          )}

          <View style={styles.dots}>
            {Array.from({ length: item.photoCount }, (_, i) => (
              <View key={i} style={[styles.dot, i === 0 && styles.dotOn]} />
            ))}
          </View>
        </LinearGradient>

        <View style={styles.info}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>
              {item.title}
            </Text>
            <View style={styles.rating}>
              <Icon name="star" size={12} color={colors.text} />
              <Text style={styles.ratingText}>{formatRating(item.rating)}</Text>
              <Text style={styles.reviews}>({item.reviewCount})</Text>
            </View>
          </View>
          <Text style={styles.meta} numberOfLines={1}>
            {meta}
          </Text>
          <View style={styles.footer}>
            <View style={styles.owner}>
              <View style={styles.ownerAvatar}>
                <Text style={styles.ownerInitial}>{item.owner.firstName[0]}</Text>
              </View>
              <Text style={styles.ownerName}>{item.owner.firstName}</Text>
              {item.owner.verified && <Icon name="verified" size={13} color={colors.brand} />}
            </View>
            <Text style={styles.price}>
              <Text style={styles.priceValue}>{formatPrice(item.pricePerDayCents)}</Text> /dia
            </Text>
          </View>
        </View>
      </Pressable>

      {/* Fora do Pressable do card: botão não pode ficar dentro de botão. */}
      <Pressable
        onPress={onToggleSave}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={saved ? 'Remover dos salvos' : 'Salvar'}
        style={styles.heart}>
        <Icon name={saved ? 'heartFill' : 'heart'} size={17} color={saved ? colors.danger : colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    ...shadow.card,
  },
  pressed: { transform: [{ scale: 0.985 }] },
  hovered: {
    transform: [{ translateY: -3 }],
    shadowOpacity: 0.16,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
  },
  photo: {
    height: 170,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoEmoji: { fontSize: 72 },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.94)',
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: radius.sm,
  },
  badgeText: { fontSize: 11.5, fontWeight: '700', color: colors.text },
  heart: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: { position: 'absolute', bottom: 10, flexDirection: 'row', gap: 4 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.55)' },
  dotOn: { width: 16, backgroundColor: '#fff' },
  info: { padding: spacing.md + 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1, fontSize: 16, fontWeight: '700', color: colors.text },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { fontSize: 13, fontWeight: '600', color: colors.text },
  reviews: { fontSize: 12, color: colors.textSubtle },
  meta: { fontSize: 13, color: colors.textMuted, marginTop: 3, marginBottom: spacing.md },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  owner: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ownerAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ownerInitial: { color: '#fff', fontSize: 12, fontWeight: '700' },
  ownerName: { fontSize: 12.5, color: '#475569' },
  price: { fontSize: 12.5, color: colors.textMuted },
  priceValue: { fontSize: 18, fontWeight: '700', color: colors.text },
});
