import {
  MONTHS_LONG,
  isDayBusy,
  isInRange,
  isRangeAvailable,
  parseDay,
  toIsoDay,
  todayIso,
  type DateRange,
} from '@taketo/shared';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

const WEEK = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

type Props = {
  /** Seleção atual; `end` vazio enquanto só o início foi escolhido. */
  value: { start: string | null; end: string | null };
  onChange: (value: { start: string | null; end: string | null }) => void;
  busy: DateRange[];
};

/** Calendário de um mês com seleção de período (toque no início e no fim). */
export function RangeCalendar({ value, onChange, busy }: Props) {
  const today = todayIso();
  const first = parseDay(value.start ?? today);
  const [month, setMonth] = useState({ y: first.getFullYear(), m: first.getMonth() });

  const startOfMonth = new Date(month.y, month.m, 1);
  const daysInMonth = new Date(month.y, month.m + 1, 0).getDate();
  const cells: (string | null)[] = [
    ...Array.from({ length: startOfMonth.getDay() }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => toIsoDay(new Date(month.y, month.m, i + 1))),
  ];
  while (cells.length % 7) cells.push(null);

  const isCurrentMonth = month.y === parseDay(today).getFullYear() && month.m === parseDay(today).getMonth();

  const shift = (delta: number) =>
    setMonth(({ y, m }) => {
      const d = new Date(y, m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const pick = (iso: string) => {
    const { start, end } = value;
    // Sem início, ou período já completo: recomeça a seleção.
    if (!start || end) return onChange({ start: iso, end: null });
    if (iso < start) return onChange({ start: iso, end: null });
    // O período não pode passar por cima de dias ocupados.
    if (!isRangeAvailable({ start, end: iso }, busy)) return onChange({ start: iso, end: null });
    onChange({ start, end: iso });
  };

  const selected: DateRange | null = value.start ? { start: value.start, end: value.end ?? value.start } : null;

  return (
    <View>
      <View style={styles.header}>
        <Pressable
          onPress={() => shift(-1)}
          disabled={isCurrentMonth}
          accessibilityLabel="Mês anterior"
          hitSlop={8}
          style={[styles.nav, isCurrentMonth && styles.navOff]}>
          <SymbolView
            name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }}
            size={18}
            tintColor={colors.text}
          />
        </Pressable>
        <Text style={styles.month}>
          {MONTHS_LONG[month.m]} {month.y}
        </Text>
        <Pressable onPress={() => shift(1)} accessibilityLabel="Próximo mês" hitSlop={8} style={styles.nav}>
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={18}
            tintColor={colors.text}
          />
        </Pressable>
      </View>

      <View style={styles.row}>
        {WEEK.map((w, i) => (
          <Text key={i} style={styles.week}>
            {w}
          </Text>
        ))}
      </View>

      <View style={styles.grid}>
        {cells.map((iso, i) => {
          if (!iso) return <View key={`e${i}`} style={styles.cell} />;
          const past = iso < today;
          const taken = isDayBusy(iso, busy);
          const off = past || taken;
          const edge = iso === value.start || iso === value.end;
          const inside = !!selected && !edge && isInRange(iso, selected);
          return (
            <Pressable
              key={iso}
              disabled={off}
              onPress={() => pick(iso)}
              accessibilityRole="button"
              accessibilityLabel={`${parseDay(iso).getDate()} de ${MONTHS_LONG[month.m]}${taken ? ', indisponível' : ''}`}
              accessibilityState={{ disabled: off, selected: edge || inside }}
              style={styles.cell}>
              <View style={[styles.day, inside && styles.dayInside, edge && styles.dayEdge]}>
                <Text
                  style={[
                    styles.dayText,
                    off && styles.dayTextOff,
                    taken && styles.dayTextTaken,
                    edge && styles.dayTextEdge,
                  ]}>
                  {parseDay(iso).getDate()}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.brand }]} />
          <Text style={styles.legendText}>Sua seleção</Text>
        </View>
        <View style={styles.legendItem}>
          <Text style={[styles.legendText, styles.dayTextTaken]}>12</Text>
          <Text style={styles.legendText}>Já reservado</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  nav: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navOff: { opacity: 0.3 },
  month: { fontSize: 16, fontWeight: '700', color: colors.text },
  row: { flexDirection: 'row' },
  week: { flex: 1, textAlign: 'center', fontSize: 12, color: colors.textSubtle, paddingBottom: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  // Altura fixa: no PC o calendário fica largo e células quadradas ficariam enormes.
  cell: { width: `${100 / 7}%`, height: 46, padding: 2, alignItems: 'center' },
  day: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 21 },
  dayInside: { backgroundColor: colors.brandSoft, borderRadius: 8 },
  dayEdge: { backgroundColor: colors.brand },
  dayText: { fontSize: 15, fontWeight: '500', color: colors.text },
  dayTextOff: { color: '#CBD5E1' },
  dayTextTaken: { textDecorationLine: 'line-through', color: '#CBD5E1' },
  dayTextEdge: { color: '#fff', fontWeight: '700' },
  legend: { flexDirection: 'row', gap: 18, marginTop: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 12, height: 12, borderRadius: 6 },
  legendText: { fontSize: 12, color: colors.textMuted },
});
