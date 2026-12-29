import {
  CATEGORIES,
  ITEMS,
  currencyOf,
  formatDateRange,
  formatItemPrice,
  formatPrice,
  getCity,
  getItem,
  type CategoryId,
  type Currency,
  type Item,
} from '@taketo/shared';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CityPicker } from '@/components/city-picker';
import { CategoryRail } from '@/components/explore/category-rail';
import { ItemCard } from '@/components/explore/item-card';
import { ResultsBar, type QuickFilter, type ViewMode } from '@/components/explore/results-bar';
import { SearchHeader } from '@/components/explore/search-header';
import { ItemRow } from '@/components/item-row';
import { ItemsMap } from '@/components/map/items-map';
import { DEMO } from '@/constants/demo';
import { colors, spacing } from '@/constants/theme';
import { useStore } from '@/data/store';
import { GRID_GAP, PAGE_PADDING, useResponsive } from '@/hooks/use-responsive';
import { soon } from '@/lib/soon';

/** Teto do filtro "Até ..." na moeda de cada cidade. */
const CHEAP_LIMIT_CENTS: Record<Currency, number> = { BRL: 8000, USD: 3000 };

function quickFilters(currency: Currency): QuickFilter[] {
  return [
    { id: 'instant', label: 'Reserva imediata', icon: 'bolt' },
    { id: 'cheap', label: `Até ${formatPrice(CHEAP_LIMIT_CENTS[currency], currency)}` },
    { id: 'delivery', label: 'Entrega', icon: 'truck' },
    { id: 'beginner', label: 'Iniciante' },
  ];
}

const FILTER_TESTS: Record<string, (item: Item) => boolean> = {
  instant: (i) => i.instantBook,
  cheap: (i) => i.pricePerDayCents <= CHEAP_LIMIT_CENTS[currencyOf(i)],
  delivery: (i) => i.delivery,
  beginner: (i) => i.level === 'iniciante',
};

function toggle(set: ReadonlySet<string>, id: string) {
  const next = new Set(set);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

function openItem(id: string) {
  router.push({ pathname: '/item/[id]', params: { id } });
}

export default function ExploreScreen() {
  const [category, setCategory] = useState<CategoryId>('surf');
  const [mode, setMode] = useState<ViewMode>('lista');
  const [filters, setFilters] = useState<ReadonlySet<string>>(new Set());
  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [pickingCity, setPickingCity] = useState(false);
  const { saved, toggleSaved, city, setCity } = useStore();
  const { topNav, columns, frameWidth, cardWidth } = useResponsive();
  const grid = columns > 1;
  const cityInfo = getCity(city);

  const current = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];

  const items = useMemo(
    () =>
      ITEMS.filter((i) => i.cityId === city && i.categoryId === category)
        .filter((i) => [...filters].every((f) => FILTER_TESTS[f]?.(i) ?? true))
        .sort((a, b) => a.distanceKm - b.distanceKm),
    [city, category, filters],
  );

  const pins = useMemo(
    () => items.map((i) => ({ id: i.id, lat: i.lat, lng: i.lng, label: formatItemPrice(i) })),
    [items],
  );
  const selectedItem = selectedPin ? getItem(selectedPin) : undefined;

  const header = (
    <View style={topNav && styles.wideHeader}>
      <CityPicker
        visible={pickingCity}
        value={city}
        onClose={() => setPickingCity(false)}
        onChange={(c) => {
          setCity(c);
          setSelectedPin(null);
        }}
      />
      {/* No PC a busca fica na barra de navegação do topo. */}
      {!topNav && (
        <SearchHeader
          city={cityInfo.name}
          dateLabel={formatDateRange(DEMO.dates.start, DEMO.dates.end)}
          userInitial={DEMO.userInitial}
          hasNotifications
          onPressCity={() => setPickingCity(true)}
          onPressSearch={() => soon('A busca')}
          onPressFilters={() => soon('A tela de filtros')}
        />
      )}
      <CategoryRail
        categories={CATEGORIES}
        selected={category}
        onSelect={(c) => {
          setCategory(c);
          setSelectedPin(null);
        }}
      />
      <ResultsBar
        title={current.listTitle}
        count={items.length}
        mode={mode}
        onModeChange={(m) => {
          setMode(m);
          setSelectedPin(null);
        }}
        filters={quickFilters(cityInfo.currency)}
        active={filters}
        onToggleFilter={(id) => setFilters((f) => toggle(f, id))}
      />
    </View>
  );

  if (mode === 'mapa') {
    return (
      <SafeAreaView style={styles.safe} edges={topNav ? [] : ['top']}>
        <View style={[styles.mapHeader, { width: frameWidth }]}>{header}</View>
        <View style={styles.mapArea}>
          {/* key: ao trocar categoria/filtros o mapa reenquadra os pinos. */}
          <ItemsMap
            key={`${city}-${category}-${[...filters].join(',')}`}
            pins={pins}
            center={cityInfo}
            selectedId={selectedPin}
            onSelect={setSelectedPin}
          />
          {selectedItem && (
            <View style={[styles.mapCard, topNav && styles.mapCardWide]}>
              <ItemRow item={selectedItem} onPress={() => openItem(selectedItem.id)} />
            </View>
          )}
          {items.length === 0 && (
            <View style={styles.mapEmpty}>
              <Text style={styles.emptyTitle}>Nada com esses filtros</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }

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
          filters.size > 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Nada com esses filtros</Text>
              <Text style={styles.emptyText}>Tente remover algum filtro ou trocar as datas.</Text>
            </View>
          ) : (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>
                Ainda não há {current.listTitle.toLowerCase()} em {cityInfo.short}
              </Text>
              <Text style={styles.emptyText}>Veja outra categoria ou troque de cidade.</Text>
            </View>
          )
        }
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            saved={saved.has(item.id)}
            onToggleSave={() => toggleSaved(item.id)}
            onPress={() => openItem(item.id)}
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
  mapHeader: { alignSelf: 'center' },
  mapArea: { flex: 1 },
  mapCard: { position: 'absolute', left: 16, right: 16, bottom: 100 },
  mapCardWide: { left: 24, right: undefined, bottom: 24, width: 380 },
  mapEmpty: {
    position: 'absolute',
    top: 16,
    alignSelf: 'center',
    backgroundColor: colors.surface,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  empty: { alignItems: 'center', padding: spacing.xxl, gap: spacing.xs },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  emptyText: { fontSize: 14, color: colors.textMuted, textAlign: 'center' },
});
