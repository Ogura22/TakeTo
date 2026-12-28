import { CATEGORIES, ITEMS, formatDateRange, type CategoryId, type Item } from '@taketo/shared';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryRail } from '@/components/explore/category-rail';
import { ItemCard } from '@/components/explore/item-card';
import { ResultsBar, type QuickFilter, type ViewMode } from '@/components/explore/results-bar';
import { SearchHeader } from '@/components/explore/search-header';
import { DEMO } from '@/constants/demo';
import { colors, spacing } from '@/constants/theme';
import { GRID_GAP, PAGE_PADDING, useResponsive } from '@/hooks/use-responsive';
import { soon } from '@/lib/soon';

const QUICK_FILTERS: QuickFilter[] = [
  { id: 'instant', label: 'Reserva imediata', icon: 'bolt' },
  { id: 'upTo80', label: 'Até R$ 80' },
  { id: 'delivery', label: 'Entrega', icon: 'truck' },
  { id: 'beginner', label: 'Iniciante' },
];

const FILTER_TESTS: Record<string, (item: Item) => boolean> = {
  instant: (i) => i.instantBook,
  upTo80: (i) => i.pricePerDayCents <= 8000,
  delivery: (i) => i.delivery,
  beginner: (i) => i.level === 'iniciante',
};

function toggle(set: ReadonlySet<string>, id: string) {
  const next = new Set(set);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

export default function ExploreScreen() {
  const [category, setCategory] = useState<CategoryId>('surf');
  const [mode, setMode] = useState<ViewMode>('lista');
  const [filters, setFilters] = useState<ReadonlySet<string>>(new Set());
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set(['i2']));
  const { topNav, columns, frameWidth, cardWidth } = useResponsive();
  const grid = columns > 1;

  const current = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];

  const items = useMemo(
    () =>
      ITEMS.filter((i) => i.categoryId === category)
        .filter((i) => [...filters].every((f) => FILTER_TESTS[f]?.(i) ?? true))
        .sort((a, b) => a.distanceKm - b.distanceKm),
    [category, filters],
  );

  const header = (
    <View style={topNav && styles.wideHeader}>
      {/* No PC a busca fica na barra de navegação do topo. */}
      {!topNav && (
        <SearchHeader
          city={DEMO.city}
          dateLabel={formatDateRange(DEMO.dates.start, DEMO.dates.end)}
          userInitial={DEMO.userInitial}
          hasNotifications
          onPressSearch={() => soon('A busca')}
          onPressFilters={() => soon('A tela de filtros')}
        />
      )}
      <CategoryRail categories={CATEGORIES} selected={category} onSelect={setCategory} />
      <ResultsBar
        title={current.listTitle}
        count={items.length}
        mode={mode}
        onModeChange={(m) => (m === 'mapa' ? soon('O mapa') : setMode(m))}
        filters={QUICK_FILTERS}
        active={filters}
        onToggleFilter={(id) => setFilters((f) => toggle(f, id))}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={topNav ? [] : ['top']}>
      <FlatList
        // numColumns não pode mudar com a lista montada: a key força remontar.
        key={`cols-${columns}`}
        data={items}
        keyExtractor={(i) => i.id}
        numColumns={columns}
        columnWrapperStyle={grid ? styles.row : undefined}
        ListHeaderComponent={header}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[styles.list, { width: frameWidth }, topNav && styles.listWide]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Nada com esses filtros</Text>
            <Text style={styles.emptyText}>Tente remover algum filtro ou trocar as datas.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            emoji={current.emoji}
            saved={saved.has(item.id)}
            onToggleSave={() => setSaved((s) => toggle(s, item.id))}
            onPress={() => soon('A página do item')}
            style={grid ? { width: cardWidth, marginHorizontal: 0, marginBottom: GRID_GAP } : undefined}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  // 120 deixa o último card acima da barra de abas do celular.
  list: { alignSelf: 'center', paddingBottom: 120 },
  listWide: { paddingBottom: 48 },
  wideHeader: { paddingTop: spacing.sm, paddingBottom: spacing.sm },
  row: { paddingHorizontal: PAGE_PADDING, gap: GRID_GAP },
  empty: { alignItems: 'center', padding: spacing.xxl, gap: spacing.xs },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  emptyText: { fontSize: 14, color: colors.textMuted, textAlign: 'center' },
});
