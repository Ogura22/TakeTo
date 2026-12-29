import {
  BOOKING_FLOW,
  STEP_LABEL,
  canCancel,
  currencyOf,
  formatDateRange,
  formatDay,
  formatDays,
  formatItemPrice,
  getItem,
  type Booking,
  type Item,
} from '@taketo/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { Card, ItemRow, StatusPill } from '@/components/item-row';
import { AreaMap } from '@/components/map/area-map';
import { BackButton, Button, Divider } from '@/components/ui';
import { colors, radius } from '@/constants/theme';
import { useStore } from '@/data/store';
import { PAGE_PADDING, useResponsive } from '@/hooks/use-responsive';
import { confirmAction, soon } from '@/lib/soon';

/** O que a pessoa precisa saber ou fazer agora, conforme a etapa. */
function NextStep({ booking, item, onPay }: { booking: Booking; item: Item; onPay: () => void }) {
  const owner = item.owner.firstName;
  switch (booking.status) {
    case 'solicitada':
      return (
        <Text style={styles.next}>
          Pedido enviado para {owner}. Ele costuma responder em {item.owner.responseTime}. Nada foi cobrado.
        </Text>
      );
    case 'aceita':
      return (
        <View style={{ gap: 12 }}>
          <Text style={styles.next}>
            {item.instantBook ? 'Reserva confirmada na hora!' : `${owner} aceitou seu pedido!`} Pague para garantir as
            datas.
          </Text>
          <Button label={`Pagar ${formatItemPrice(item, booking.quote.totalCents)}`} onPress={onPay} />
          <Text style={styles.small}>{currencyOf(item) === 'BRL' ? 'Cartão ou Pix.' : 'Cartão.'} A caução de {formatItemPrice(item, booking.quote.depositCents)} fica só bloqueada.</Text>
        </View>
      );
    case 'paga':
      return (
        <Text style={styles.next}>
          Tudo pago. {booking.pickup === 'entrega' ? `${owner} leva o equipamento até você` : `Retire com ${owner}`} em{' '}
          {formatDay(booking.range.start)}. O endereço e o horário estão na conversa.
        </Text>
      );
    case 'retirada':
      return <Text style={styles.next}>Bom proveito! Devolva até {formatDay(booking.range.end)}.</Text>;
    case 'devolvida':
      return <Text style={styles.next}>{owner} está conferindo o equipamento. A caução é liberada em seguida.</Text>;
    case 'concluida':
      return (
        <View style={{ gap: 12 }}>
          <Text style={styles.next}>Aluguel concluído e caução liberada. Que tal avaliar {owner}?</Text>
          <Button label="Avaliar" variant="secondary" onPress={() => soon('A avaliação')} />
        </View>
      );
    case 'cancelada':
      return <Text style={styles.next}>Reserva cancelada. Nenhum valor foi cobrado.</Text>;
    default:
      return <Text style={styles.next}>Nossa equipe está analisando este aluguel.</Text>;
  }
}

function Timeline({ booking }: { booking: Booking }) {
  const current = BOOKING_FLOW.indexOf(booking.status);
  return (
    <View>
      {BOOKING_FLOW.map((step, i) => {
        const done = current >= 0 && i <= current;
        const last = i === BOOKING_FLOW.length - 1;
        return (
          <View key={step} style={styles.step}>
            <View style={styles.stepRail}>
              <View style={[styles.stepDot, done && styles.stepDotDone, i === current && styles.stepDotNow]}>
                {done && <Text style={styles.stepCheck}>✓</Text>}
              </View>
              {!last && <View style={[styles.stepLine, i < current && styles.stepLineDone]} />}
            </View>
            <Text style={[styles.stepText, done && styles.stepTextDone, i === current && styles.stepTextNow]}>
              {STEP_LABEL[step]}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

export default function BookingScreen() {
  const { id, nova } = useLocalSearchParams<{ id: string; nova?: string }>();
  const { bookings, cancelBooking, advanceBooking } = useStore();
  const { topNav, frameWidth } = useResponsive();
  const booking = bookings.find((b) => b.id === id);
  const item = booking ? getItem(booking.itemId) : undefined;

  if (!booking || !item) {
    return <EmptyState emoji="📅" title="Reserva não encontrada" text="Veja suas reservas na aba Reservas." />;
  }

  const cancel = () =>
    confirmAction('Cancelar reserva?', 'As datas voltam a ficar livres para outras pessoas.', 'Cancelar reserva', () =>
      cancelBooking(booking.id),
    );

  // Aviso só logo após criar: pedido enviado, ou confirmada na hora (reserva imediata).
  const isNew =
    nova === '1' && (booking.status === 'solicitada' || (booking.status === 'aceita' && item.instantBook));

  return (
    <SafeAreaView style={styles.screen} edges={topNav ? [] : ['top']}>
      <ScrollView contentContainerStyle={[styles.wrap, { width: topNav ? Math.min(frameWidth, 760) : '100%' }]}>
        <View style={styles.top}>
          <BackButton />
          <Text style={styles.title}>Sua reserva</Text>
        </View>

        {isNew && (
          <View style={styles.success}>
            <Text style={styles.successTitle}>
              {booking.status === 'aceita' ? '🎉 Reserva confirmada!' : '✅ Pedido enviado!'}
            </Text>
            <Text style={styles.successText}>Acompanhe tudo por aqui e pela aba Reservas.</Text>
          </View>
        )}

        <Card>
          <ItemRow
            item={item}
            subtitle={formatDateRange(booking.range.start, booking.range.end)}
            onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })}
            style={styles.flat}
          />
          <View style={styles.pillRow}>
            <StatusPill status={booking.status} />
          </View>
          <Divider />
          <NextStep booking={booking} item={item} onPay={() => advanceBooking(booking.id)} />
        </Card>

        {booking.status !== 'cancelada' && (
          <Card style={styles.mt}>
            <Text style={styles.h2}>Andamento</Text>
            <Timeline booking={booking} />
          </Card>
        )}

        <Card style={styles.mt}>
          <Text style={styles.h2}>Resumo</Text>
          <View style={styles.line}>
            <Text style={styles.lineText}>
              {formatItemPrice(item, item.pricePerDayCents)} × {formatDays(booking.quote.days)}
            </Text>
            <Text style={styles.lineText}>{formatItemPrice(item, booking.quote.subtotalCents)}</Text>
          </View>
          {booking.quote.deliveryCents > 0 && (
            <View style={styles.line}>
              <Text style={styles.lineText}>Entrega e busca</Text>
              <Text style={styles.lineText}>{formatItemPrice(item, booking.quote.deliveryCents)}</Text>
            </View>
          )}
          <View style={styles.line}>
            <Text style={styles.total}>Total</Text>
            <Text style={styles.total}>{formatItemPrice(item, booking.quote.totalCents)}</Text>
          </View>
          <Text style={styles.small}>
            {booking.pickup === 'entrega' ? 'Entrega no seu endereço' : `Retirada em ${item.neighborhood}`} · caução de{' '}
            {formatItemPrice(item, booking.quote.depositCents)}
          </Text>
          {booking.message && <Text style={styles.message}>“{booking.message}”</Text>}
          <View style={styles.map}>
            <AreaMap lat={item.lat} lng={item.lng} />
          </View>
        </Card>

        <View style={styles.actions}>
          <Button label={`Conversar com ${item.owner.firstName}`} variant="secondary" onPress={() => soon('O chat')} />
          {canCancel(booking.status) && <Button label="Cancelar reserva" variant="danger" onPress={cancel} />}
        </View>

        {/* Enquanto não há back-end nem o lado do dono, este painel simula as
            próximas etapas para dar para testar o fluxo inteiro. */}
        {booking.status !== 'concluida' && booking.status !== 'cancelada' && (
          <View style={styles.test}>
            <Text style={styles.testTitle}>🧪 Modo de teste</Text>
            <Text style={styles.small}>Simula o que o dono e o sistema fariam a seguir.</Text>
            <Button label="Avançar para a próxima etapa" variant="secondary" onPress={() => advanceBooking(booking.id)} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  wrap: { alignSelf: 'center', padding: PAGE_PADDING, paddingBottom: 60 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  success: {
    backgroundColor: colors.brandSoft,
    borderRadius: radius.lg,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  successTitle: { fontSize: 17, fontWeight: '800', color: colors.brandText },
  successText: { fontSize: 14, color: colors.brandText, marginTop: 2 },
  flat: { padding: 0, shadowOpacity: 0, elevation: 0 },
  pillRow: { marginTop: 12 },
  next: { fontSize: 15, color: '#334155', lineHeight: 22 },
  small: { fontSize: 12.5, color: colors.textMuted, lineHeight: 18 },
  mt: { marginTop: 16 },
  h2: { fontSize: 17, fontWeight: '700', color: colors.text, marginBottom: 12 },
  step: { flexDirection: 'row', gap: 12 },
  stepRail: { alignItems: 'center', width: 22 },
  stepDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotDone: { backgroundColor: colors.brand, borderColor: colors.brand },
  stepDotNow: { shadowColor: colors.brand, shadowOpacity: 0.5, shadowRadius: 6, shadowOffset: { width: 0, height: 0 } },
  stepCheck: { color: '#fff', fontSize: 12, fontWeight: '800' },
  stepLine: { width: 2, flex: 1, minHeight: 18, backgroundColor: '#E2E8F0' },
  stepLineDone: { backgroundColor: colors.brand },
  stepText: { fontSize: 14.5, color: colors.textSubtle, paddingTop: 1, paddingBottom: 16 },
  stepTextDone: { color: '#334155' },
  stepTextNow: { color: colors.text, fontWeight: '700' },
  line: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  lineText: { fontSize: 15, color: '#334155' },
  total: { fontSize: 17, fontWeight: '800', color: colors.text },
  message: { fontSize: 14, color: '#334155', fontStyle: 'italic', marginTop: 10 },
  map: { height: 160, borderRadius: radius.lg, overflow: 'hidden', marginTop: 14 },
  actions: { gap: 10, marginTop: 16 },
  test: {
    marginTop: 24,
    padding: 16,
    gap: 10,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
  },
  testTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
});
