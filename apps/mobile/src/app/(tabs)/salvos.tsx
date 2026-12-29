import { ITEMS, categoryOf } from '@taketo/shared';
import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { ItemCard } from '@/components/explore/item-card';
import { colors } from '@/constants/theme';
import { useStore } from '@/data/store';
import { GRID_GAP, PAGE_PADDING, useResponsive } from '@/hooks/use-responsive';

export default function SavedScreen() {
  const { saved, toggleSaved } = useStore();
  const { topNav, columns, frameWidth, cardWidth } = useResponsive();
  const items = ITEMS.filter((i) => saved.has(i.id));
  const grid = columns > 1;

  if (items.length === 0) {
    return (
      <EmptyState emoji="♡" title="Nada salvo ainda" text="Toque no coração de um equipamento para guardá-lo aqui." />
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={topNav ? [] : ['top']}>
      <FlatList
        key={`cols-${columns}`}
        data={items}
        keyExtractor={(i) => i.id}
        numColumns={columns}
        columnWrapperStyle={grid ? styles.row : undefined}
        contentContainerStyle={[styles.list, { width: frameWidth }]}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Salvos</Text>
            <Text style={styles.count}>{items.length === 1 ? '1 equipamento' : `${items.length} equipamentos`}</Text>
          </View>
        }
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            emoji={categoryOf(item).emoji}
            saved
            onToggleSave={() => toggleSaved(item.id)}
            onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })}
            style={grid ? { width: cardWidth, marginHorizontal: 0, marginBottom: GRID_GAP } : undefined}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { alignSelf: 'center', paddingBottom: 120 },
  header: { paddingHorizontal: PAGE_PADDING, paddingTop: 12, paddingBottom: 16 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  count: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  row: { paddingHorizontal: PAGE_PADDING, gap: GRID_GAP },
});
