import {
  busyRanges,
  deliveryFeeCents,
  formatDateRange,
  formatDay,
  formatDays,
  formatItemPrice,
  getItem,
  isRangeAvailable,
  quote,
  type DateRange,
  type PickupMethod,
} from '@taketo/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { RangeCalendar } from '@/components/calendar';
import { EmptyState } from '@/components/empty-state';
import { Card, ItemRow } from '@/components/item-row';
import { BackButton, Button, Divider } from '@/components/ui';
import { DEMO } from '@/constants/demo';
import { colors, radius } from '@/constants/theme';
import { useStore } from '@/data/store';
import { PAGE_PADDING, useResponsive } from '@/hooks/use-responsive';

type Selection = { start: string | null; end: string | null };

function PickupOption({
  title,
  detail,
  price,
  on,
  onPress,
}: {
  title: string;
  detail: string;
  price: string;
  on: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: on }}
      style={[styles.option, on && styles.optionOn]}>
      <View style={[styles.radio, on && styles.radioOn]}>{on && <View style={styles.radioDot} />}</View>
      <View style={{ flex: 1 }}>
        <Text style={styles.optionTitle}>{title}</Text>
        <Text style={styles.optionDetail}>{detail}</Text>
      </View>
      <Text style={styles.optionPrice}>{price}</Text>
    </Pressable>
  );
}

function Line({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={styles.line}>
      <Text style={[styles.lineLabel, strong && styles.lineStrong]}>{label}</Text>
      <Text style={[styles.lineValue, strong && styles.lineStrong]}>{value}</Text>
    </View>
  );
}

export default function RequestBookingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = getItem(id ?? '');
  const { bookings, createBooking } = useStore();
  const { topNav, frameWidth } = useResponsive();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const busy = useMemo(() => (item ? busyRanges(item, bookings) : []), [item, bookings]);

  // Começa com as datas da busca, se estiverem livres para este item.
  const [sel, setSel] = useState<Selection>(() =>
    isRangeAvailable(DEMO.dates, busy) ? { ...DEMO.dates } : { start: null, end: null },
  );
  const [pickup, setPickup] = useState<PickupMethod>('retirada');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  if (!item) {
    return <EmptyState emoji="🔎" title="Item não encontrado" text="Ele pode ter sido removido pelo dono." />;
  }

  const range: DateRange | null = sel.start && sel.end ? { start: sel.start, end: sel.end } : null;
  const q = range ? quote(item, range, pickup) : null;
  const wide = topNav && width >= 900;
  const cta = item.instantBook ? 'Reservar agora' : 'Solicitar reserva';

  const submit = () => {
    if (!range) return;
    setSending(true);
    const booking = createBooking({ itemId: item.id, range, pickup, message: message.trim() || undefined });
    router.replace({ pathname: '/reserva/[id]', params: { id: booking.id, nova: '1' } });
  };

  const datesHint = !sel.start
    ? 'Toque no dia da retirada.'
    : !sel.end
      ? `Retirada em ${formatDay(sel.start)}. Agora toque no dia da devolução.`
      : formatDateRange(sel.start, sel.end);

  const form = (
    <View>
      <Text style={styles.h2}>Quando?</Text>
      <Text style={[styles.hint, !!range && styles.hintOk]}>{datesHint}</Text>
      <Card style={styles.calendarCard}>
        <RangeCalendar value={sel} onChange={setSel} busy={busy} />
      </Card>

      <Text style={[styles.h2, styles.mt]}>Como você pega o equipamento?</Text>
      <View style={styles.options}>
        <PickupOption
          title="Retirar com o dono"
          detail={`${item.neighborhood} · endereço enviado após a confirmação`}
          price="Grátis"
          on={pickup === 'retirada'}
          onPress={() => setPickup('retirada')}
        />
        {item.delivery && (
          <PickupOption
            title="Receber em casa"
            detail="O dono leva e busca no seu endereço"
            price={`+ ${formatItemPrice(item, deliveryFeeCents(item))}`}
            on={pickup === 'entrega'}
            onPress={() => setPickup('entrega')}
          />
        )}
      </View>

      <Text style={[styles.h2, styles.mt]}>Mensagem para {item.owner.firstName}</Text>
      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Conte seu nível, horário que prefere retirar…"
        placeholderTextColor={colors.textSubtle}
        multiline
        maxLength={400}
        style={styles.input}
      />
    </View>
  );

  const summary = (
    <Card>
      <ItemRow item={item} style={styles.summaryItem} />
      <Divider />
      {q ? (
        <>
          <Line label={`${formatItemPrice(item, item.pricePerDayCents)} × ${formatDays(q.days)}`} value={formatItemPrice(item, q.subtotalCents)} />
          {q.deliveryCents > 0 && <Line label="Entrega e busca" value={formatItemPrice(item, q.deliveryCents)} />}
          <View style={styles.totalSep} />
          <Line label="Total" value={formatItemPrice(item, q.totalCents)} strong />
          <Text style={styles.deposit}>
            + caução de {formatItemPrice(item, q.depositCents)} bloqueada no cartão e liberada na devolução.
          </Text>
        </>
      ) : (
        <Text style={styles.hint}>Escolha as datas para ver o total.</Text>
      )}
      {wide && <Button label={cta} onPress={submit} disabled={!range} loading={sending} style={styles.mtSmall} />}
      <Text style={styles.policy}>
        {item.instantBook
          ? 'Reserva imediata: confirmada na hora. Cancelamento grátis até 24 h antes.'
          : `Nada é cobrado agora. ${item.owner.firstName} costuma responder em ${item.owner.responseTime}.`}
      </Text>
    </Card>
  );

  if (wide) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={[styles.wideWrap, { width: frameWidth }]}>
        <View style={styles.wideTop}>
          <BackButton />
          <Text style={styles.title}>{cta}</Text>
        </View>
        <View style={styles.columns}>
          <View style={styles.formCol}>{form}</View>
          <View style={styles.side}>{summary}</View>
        </View>
      </ScrollView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.top}>
        <BackButton />
        <Text style={styles.title}>{cta}</Text>
      </View>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 120 + insets.bottom }]}>
        {form}
        <View style={styles.mt}>{summary}</View>
      </ScrollView>
      <View style={[styles.bar, { paddingBottom: 12 + insets.bottom }]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.barTotal}>{q ? formatItemPrice(item, q.totalCents) : '—'}</Text>
          <Text style={styles.barNote}>{q ? `${formatDays(q.days)} · total` : 'Escolha as datas'}</Text>
        </View>
        <Button label={cta} onPress={submit} disabled={!range} loading={sending} style={styles.barBtn} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  top: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 8 },
  title: { fontSize: 20, fontWeight: '800', color: colors.text },
  content: { padding: PAGE_PADDING },
  h2: { fontSize: 17, fontWeight: '700', color: colors.text },
  hint: { fontSize: 13.5, color: colors.textMuted, marginTop: 4 },
  hintOk: { color: colors.brandText, fontWeight: '600' },
  mt: { marginTop: 26 },
  mtSmall: { marginTop: 18 },
  calendarCard: { marginTop: 12 },
  options: { gap: 10, marginTop: 12 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 14,
  },
  optionOn: { borderColor: colors.brand, backgroundColor: '#F7FDFB' },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { borderColor: colors.brand },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: colors.brand },
  optionTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  optionDetail: { fontSize: 12.5, color: colors.textMuted, marginTop: 2 },
  optionPrice: { fontSize: 14, fontWeight: '700', color: colors.text },
  input: {
    marginTop: 12,
    minHeight: 90,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    fontSize: 15,
    color: colors.text,
    textAlignVertical: 'top',
  },
  summaryItem: { padding: 0, shadowOpacity: 0, elevation: 0 },
  line: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  lineLabel: { fontSize: 15, color: '#334155' },
  lineValue: { fontSize: 15, color: '#334155' },
  lineStrong: { fontSize: 17, fontWeight: '800', color: colors.text },
  totalSep: { height: 1, backgroundColor: '#EEF0F3', marginVertical: 8 },
  deposit: { fontSize: 12.5, color: colors.textMuted, marginTop: 4, lineHeight: 18 },
  policy: { fontSize: 12.5, color: colors.textMuted, textAlign: 'center', marginTop: 14, lineHeight: 18 },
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
  barTotal: { fontSize: 19, fontWeight: '800', color: colors.text },
  barNote: { fontSize: 12, color: colors.textMuted },
  barBtn: { paddingHorizontal: 22 },
  wideWrap: { alignSelf: 'center', paddingHorizontal: PAGE_PADDING, paddingBottom: 60 },
  wideTop: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 16 },
  columns: { flexDirection: 'row', gap: 48, marginTop: 8, alignItems: 'flex-start' },
  side: { width: 380 },
  formCol: { flex: 1, maxWidth: 620 },
});
