import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { colors, radius, spacing } from '@/constants/theme';

export type ViewMode = 'lista' | 'mapa';

export type QuickFilter = { id: string; label: string; icon?: IconName };

type Props = {
  title: string;
  count: number;
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  filters: QuickFilter[];
  active: ReadonlySet<string>;
  onToggleFilter: (id: string) => void;
};

export function ResultsBar({ title, count, mode, onModeChange, filters, active, onToggleFilter }: Props) {
  return (
    <View>
      <View style={styles.row}>
        <View style={styles.titleBox}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.count}>
            {count === 1 ? '1 disponível' : `${count} disponíveis`} nas suas datas
          </Text>
        </View>
        <View style={styles.toggle} accessibilityRole="tablist">
          {(['lista', 'mapa'] as const).map((m) => (
            <Pressable
              key={m}
              onPress={() => onModeChange(m)}
              accessibilityRole="tab"
              accessibilityState={{ selected: mode === m }}
              style={[styles.toggleItem, mode === m && styles.toggleOn]}>
              <Text style={[styles.toggleText, mode === m && styles.toggleTextOn]}>
                {m === 'lista' ? 'Lista' : 'Mapa'}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {filters.map((f) => {
          const on = active.has(f.id);
          return (
            <Pressable
              key={f.id}
              onPress={() => onToggleFilter(f.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              style={[styles.chip, on && styles.chipOn]}>
              {f.icon && <Icon name={f.icon} size={13} color={on ? colors.brandText : colors.text} />}
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{f.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  titleBox: { flex: 1 },
  title: { fontSize: 19, fontWeight: '700', color: colors.text, letterSpacing: -0.3 },
  count: { fontSize: 12.5, color: colors.textMuted, marginTop: 1 },
  toggle: { flexDirection: 'row', backgroundColor: colors.track, borderRadius: 12, padding: 3 },
  toggleItem: { paddingVertical: 6, paddingHorizontal: 11, borderRadius: 9 },
  toggleOn: { backgroundColor: colors.surface },
  toggleText: { fontSize: 12.5, fontWeight: '600', color: colors.textMuted },
  toggleTextOn: { color: colors.text },
  chips: { paddingHorizontal: spacing.xl, paddingBottom: spacing.md, gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipOn: { backgroundColor: colors.brandSoft, borderColor: colors.brand },
  chipText: { fontSize: 12.5, color: colors.text },
  chipTextOn: { color: colors.brandText, fontWeight: '600' },
});
