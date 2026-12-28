import type { Category, CategoryId } from '@taketo/shared';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, shadow, spacing } from '@/constants/theme';

type Props = {
  categories: Category[];
  selected: CategoryId;
  onSelect: (id: CategoryId) => void;
};

export function CategoryRail({ categories, selected, onSelect }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rail}>
      {categories.map((cat) => {
        const on = cat.id === selected;
        return (
          <Pressable
            key={cat.id}
            onPress={() => onSelect(cat.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={styles.item}>
            <View style={[styles.icon, on && styles.iconOn]}>
              <Text style={styles.emoji}>{cat.emoji}</Text>
            </View>
            <Text style={[styles.label, on && styles.labelOn]}>{cat.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  rail: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.xs, gap: spacing.lg },
  item: { alignItems: 'center', gap: 6 },
  icon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.soft,
  },
  iconOn: {
    backgroundColor: colors.brand,
    shadowColor: colors.brand,
    shadowOpacity: 0.45,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  emoji: { fontSize: 26 },
  label: { fontSize: 12, color: colors.textMuted },
  labelOn: { color: colors.text, fontWeight: '700' },
});
