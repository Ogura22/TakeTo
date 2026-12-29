import { formatItemPrice, formatRating, getCity, getItem, type Item } from '@taketo/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/icon';
import { Card } from '@/components/item-row';
import { AreaMap } from '@/components/map/area-map';
import { BackButton, Button, Divider, ItemPhoto, photoCountOf } from '@/components/ui';
import { EmptyState } from '@/components/empty-state';
import { colors, radius } from '@/constants/theme';
import { PHOTOS } from '@/data/photos.generated';
import { useStore } from '@/data/store';
import { MAX_CONTENT_WIDTH, PAGE_PADDING, useResponsive } from '@/hooks/use-responsive';

function Gallery({ item, height, width }: { item: Item; height: number; width: number }) {
  const [page, setPage] = useState(0);
  const count = photoCountOf(item);
  const hasPhotos = !!PHOTOS[item.id];
  return (
    <View style={{ height }}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
        onScroll={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
        scrollEventThrottle={64}>
        {Array.from({ length: count }, (_, i) => (
          <ItemPhoto
            key={i}
            item={item}
            index={i}
            size={110}
            // Sem foto real, cada "foto" espelha o degradê para dar sensação de galeria.
            style={{ width, height, transform: !hasPhotos && i % 2 ? [{ scaleX: -1 }] : undefined }}
          />
        ))}
      </ScrollView>
      <View style={styles.counter}>
        <Text style={styles.counterText}>
          {page + 1}/{count}
        </Text>
      </View>
    </View>
  );
}

function Badge({ icon, label, color }: { icon: IconName; label: string; color: string }) {
  return (
    <View style={styles.badge}>
      <Icon name={icon} size={14} color={color} />
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

function BookBox({ item, onBook }: { item: Item; onBook: () => void }) {
  return (
    <Card style={styles.bookBox}>
      <Text style={styles.bookPrice}>
        {formatItemPrice(item, item.pricePerDayCents)} <Text style={styles.bookPer}>/dia</Text>
      </Text>
      <Text style={styles.bookNote}>Taxas incluídas · caução de {formatItemPrice(item, item.depositCents)}</Text>
      <Button label="Escolher datas" onPress={onBook} style={{ marginTop: 16 }} />
      <Text style={styles.bookHint}>
        {item.instantBook ? 'Reserva imediata: confirmada na hora.' : 'Você só paga depois que o dono aceitar.'}
      </Text>
    </Card>
  );
}

export default function ItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = getItem(id ?? '');
  const { saved, toggleSaved } = useStore();
  const { topNav, frameWidth } = useResponsive();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  if (!item) {
    return <EmptyState emoji="🔎" title="Item não encontrado" text="Ele pode ter sido removido pelo dono." />;
  }

  const isSaved = saved.has(item.id);
  const book = () => router.push({ pathname: '/reservar/[id]', params: { id: item.id } });

  // PC: duas colunas (conteúdo + caixa de reserva). Celular: coluna única
  // com a barra de reserva fixa embaixo.
  const wide = topNav && width >= 900;
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH) - PAGE_PADDING * 2;
  const galleryWidth = wide ? contentWidth : width;

  const details = (
    <View>
      <Text style={styles.title}>{item.title}</Text>
      <View style={styles.metaRow}>
        <Icon name="star" size={14} color={colors.text} />
        <Text style={styles.meta}>
          <Text style={styles.metaStrong}>{formatRating(item.rating)}</Text> · {item.reviewCount} avaliações ·{' '}
          {item.neighborhood}
        </Text>
      </View>

      <View style={styles.badges}>
        {item.insuranceIncluded && <Badge icon="shield" label="Seguro incluso" color="#2563EB" />}
        {item.instantBook && <Badge icon="bolt" label="Reserva imediata" color="#F97316" />}
        {item.delivery && <Badge icon="truck" label="Entrega disponível" color={colors.text} />}
      </View>

      <Divider />

      <View style={styles.owner}>
        <View style={styles.ownerAvatar}>
          <Text style={styles.ownerInitial}>{item.owner.firstName[0]}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.ownerNameRow}>
            <Text style={styles.ownerName}>{item.owner.firstName}</Text>
            {item.owner.verified && <Icon name="verified" size={15} color={colors.brand} />}
          </View>
          <Text style={styles.ownerMeta}>
            {item.owner.verified ? 'Identidade verificada' : 'Verificação pendente'} · no TakeTo desde{' '}
            {item.owner.memberSince} · responde em {item.owner.responseTime}
          </Text>
        </View>
      </View>

      <Divider />

      <Text style={styles.h2}>Sobre o equipamento</Text>
      <Text style={styles.body}>{item.description}</Text>

      {item.includes.length > 0 && (
        <>
          <Text style={[styles.h2, styles.mt]}>O que vem junto</Text>
          <View style={styles.includes}>
            {item.includes.map((inc) => (
              <View key={inc} style={styles.include}>
                <Text style={styles.check}>✓</Text>
                <Text style={styles.body}>{inc}</Text>
              </View>
            ))}
          </View>
        </>
      )}

      <Divider />

      <Text style={styles.h2}>Onde retirar</Text>
      <Text style={[styles.body, styles.muted]}>
        {item.neighborhood}, {getCity(item.cityId).short}. O endereço exato chega depois da confirmação.
      </Text>
      <View style={styles.map}>
        <AreaMap lat={item.lat} lng={item.lng} />
      </View>

      <Divider />

      <Text style={styles.h2}>
        ★ {formatRating(item.rating)} · {item.reviewCount} avaliações
      </Text>
      {item.reviews.map((r) => (
        <View key={r.author} style={styles.review}>
          <View style={styles.reviewHead}>
            <View style={styles.reviewAvatar}>
              <Text style={styles.reviewInitial}>{r.author[0]}</Text>
            </View>
            <Text style={styles.reviewAuthor}>{r.author}</Text>
            <Text style={styles.reviewDate}>{'★'.repeat(r.rating)}</Text>
          </View>
          <Text style={styles.body}>{r.text}</Text>
        </View>
      ))}

      <Divider />

      <Text style={styles.h2}>Bom saber</Text>
      <Text style={[styles.body, styles.muted]}>
        A caução de {formatItemPrice(item, item.depositCents)} fica só bloqueada no cartão e é liberada quando o dono confirma a
        devolução. Cancelamento grátis até 24 h antes da retirada.
      </Text>
    </View>
  );

  if (wide) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={[styles.wideWrap, { width: frameWidth }]}>
        <View style={styles.wideTop}>
          <BackButton />
          <Pressable onPress={() => toggleSaved(item.id)} style={styles.saveLink} accessibilityRole="button">
            <Icon name={isSaved ? 'heartFill' : 'heart'} size={18} color={isSaved ? colors.danger : colors.text} />
            <Text style={styles.saveText}>{isSaved ? 'Salvo' : 'Salvar'}</Text>
          </Pressable>
        </View>
        <View style={styles.wideGallery}>
          <Gallery item={item} height={420} width={galleryWidth} />
        </View>
        <View style={styles.columns}>
          <View style={{ flex: 1 }}>{details}</View>
          <View style={styles.side}>
            <BookBox item={item} onBook={book} />
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 + insets.bottom }}>
        <Gallery item={item} height={320 + insets.top} width={galleryWidth} />
        <View style={styles.content}>{details}</View>
      </ScrollView>

      <SafeAreaView edges={['top']} style={styles.floating} pointerEvents="box-none">
        <BackButton />
        <Pressable
          onPress={() => toggleSaved(item.id)}
          accessibilityRole="button"
          accessibilityLabel={isSaved ? 'Remover dos salvos' : 'Salvar'}
          style={styles.round}>
          <Icon name={isSaved ? 'heartFill' : 'heart'} size={18} color={isSaved ? colors.danger : colors.text} />
        </Pressable>
      </SafeAreaView>

      <View style={[styles.bar, { paddingBottom: 12 + insets.bottom }]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.barPrice}>
            {formatItemPrice(item, item.pricePerDayCents)} <Text style={styles.bookPer}>/dia</Text>
          </Text>
          <Text style={styles.barNote}>Taxas incluídas</Text>
        </View>
        <Button label="Escolher datas" onPress={book} style={styles.barBtn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: PAGE_PADDING },
  counter: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    backgroundColor: 'rgba(15,23,42,0.65)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  counterText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  floating: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  round: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 6 },
  meta: { fontSize: 14, color: colors.textMuted },
  metaStrong: { color: colors.text, fontWeight: '700' },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: { fontSize: 12.5, fontWeight: '600', color: colors.text },
  owner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  ownerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ownerInitial: { color: '#fff', fontSize: 18, fontWeight: '700' },
  ownerNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ownerName: { fontSize: 16, fontWeight: '700', color: colors.text },
  ownerMeta: { fontSize: 13, color: colors.textMuted, marginTop: 2, lineHeight: 18 },
  h2: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 8 },
  mt: { marginTop: 18 },
  body: { fontSize: 15, color: '#334155', lineHeight: 22 },
  muted: { color: colors.textMuted },
  includes: { gap: 6 },
  include: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  check: { color: colors.brand, fontWeight: '800', fontSize: 15 },
  map: { height: 200, borderRadius: radius.lg, overflow: 'hidden', marginTop: 12 },
  review: { marginTop: 14, gap: 6 },
  reviewHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  reviewAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewInitial: { color: '#fff', fontWeight: '700' },
  reviewAuthor: { fontSize: 14, fontWeight: '700', color: colors.text },
  reviewDate: { fontSize: 12, color: '#F59E0B' },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: PAGE_PADDING,
    paddingTop: 12,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: '#EEF0F3',
  },
  barPrice: { fontSize: 19, fontWeight: '800', color: colors.text },
  barNote: { fontSize: 12, color: colors.textMuted },
  barBtn: { paddingHorizontal: 26 },
  bookBox: { gap: 2 },
  bookPrice: { fontSize: 26, fontWeight: '800', color: colors.text },
  bookPer: { fontSize: 14, fontWeight: '400', color: colors.textMuted },
  bookNote: { fontSize: 13, color: colors.textMuted },
  bookHint: { fontSize: 12.5, color: colors.textMuted, textAlign: 'center', marginTop: 10 },
  wideWrap: { alignSelf: 'center', paddingHorizontal: PAGE_PADDING, paddingBottom: 60 },
  wideTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  saveLink: { flexDirection: 'row', alignItems: 'center', gap: 6, padding: 8 },
  saveText: { fontSize: 14, fontWeight: '600', color: colors.text, textDecorationLine: 'underline' },
  wideGallery: { borderRadius: 24, overflow: 'hidden' },
  columns: { flexDirection: 'row', gap: 48, marginTop: 28, alignItems: 'flex-start' },
  side: { width: 360 },
});
