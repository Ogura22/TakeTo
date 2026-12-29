import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { colors, radius, shadow, spacing } from '@/constants/theme';

type Props = {
  city: string;
  dateLabel: string;
  userInitial: string;
  hasNotifications: boolean;
  onPressCity: () => void;
  onPressSearch: () => void;
  onPressFilters: () => void;
};

export function SearchHeader({
  city,
  dateLabel,
  userInitial,
  hasNotifications,
  onPressCity,
  onPressSearch,
  onPressFilters,
}: Props) {
  return (
    <View>
      <View style={styles.top}>
        <Pressable onPress={onPressCity} accessibilityRole="button" accessibilityLabel={`Trocar cidade, atual ${city}`}>
          <View style={styles.nearRow}>
            <Icon name="pin" size={13} color={colors.danger} />
            <Text style={styles.near}>Alugando em</Text>
          </View>
          <View style={styles.cityRow}>
            <Text style={styles.city}>{city}</Text>
            <Icon name="chevronDown" size={14} color={colors.text} />
          </View>
        </Pressable>
        <View style={styles.avatar} accessibilityLabel="Seu perfil">
          <Text style={styles.avatarText}>{userInitial}</Text>
          {hasNotifications && <View style={styles.badge} />}
        </View>
      </View>

      <View style={styles.search}>
        <Pressable
          onPress={onPressSearch}
          accessibilityRole="search"
          style={({ pressed }) => [styles.searchHit, pressed && styles.pressed]}>
          <Icon name="search" size={20} color={colors.text} />
          <View style={styles.searchText}>
            <Text style={styles.searchTitle}>O que você quer alugar?</Text>
            <Text style={styles.searchSub} numberOfLines={1}>
              {dateLabel}
            </Text>
          </View>
        </Pressable>
        <Pressable
          onPress={onPressFilters}
          accessibilityRole="button"
          accessibilityLabel="Filtros"
          hitSlop={8}
          style={styles.filterBtn}>
          <Icon name="filters" size={18} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  nearRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  near: { fontSize: 12, color: colors.textMuted },
  cityRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 1 },
  city: { fontSize: 18, fontWeight: '700', color: colors.text },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.danger,
    borderWidth: 2,
    borderColor: colors.background,
  },
  search: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingLeft: spacing.lg,
    paddingRight: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadow.soft,
  },
  searchHit: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  pressed: { opacity: 0.6 },
  searchText: { flex: 1 },
  searchTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  searchSub: { fontSize: 12.5, color: colors.textMuted, marginTop: 2 },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
