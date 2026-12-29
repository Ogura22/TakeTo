import { formatDateRange, getItem, isActive, type Booking } from '@taketo/shared';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { ItemRow, StatusPill } from '@/components/item-row';
import { Button } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useStore } from '@/data/store';
import { PAGE_PADDING, useResponsive } from '@/hooks/use-responsive';
import { HOME } from '@/lib/routes';
import { confirmAction } from '@/lib/soon';

function BookingRow({ booking }: { booking: Booking }) {
  const item = getItem(booking.itemId);
  if (!item) return null;
  return (
    <ItemRow
      item={item}
      subtitle={formatDateRange(booking.range.start, booking.range.end)}
      footer={<StatusPill status={booking.status} />}
      onPress={() => router.push({ pathname: '/reserva/[id]', params: { id: booking.id } })}
      style={styles.row}
    />
  );
}

export default function BookingsScreen() {
  const { bookings, ready, resetAll } = useStore();
  const { topNav, frameWidth } = useResponsive();

  if (ready && bookings.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyState
          emoji="📅"
          title="Nenhuma reserva ainda"
          text="Escolha um equipamento em Explorar, selecione as datas e faça sua primeira reserva."
        />
        <View style={styles.emptyCta}>
          <Button label="Explorar equipamentos" onPress={() => router.navigate(HOME)} />
        </View>
      </View>
    );
  }

  const active = bookings.filter((b) => isActive(b.status));
  const past = bookings.filter((b) => !isActive(b.status));

  return (
    <SafeAreaView style={styles.screen} edges={topNav ? [] : ['top']}>
      <ScrollView contentContainerStyle={[styles.wrap, { width: topNav ? Math.min(frameWidth, 860) : '100%' }]}>
        <Text style={styles.title}>Reservas</Text>

        {active.length > 0 && (
          <>
            <Text style={styles.h2}>Em andamento</Text>
            {active.map((b) => (
              <BookingRow key={b.id} booking={b} />
            ))}
          </>
        )}

        {past.length > 0 && (
          <>
            <Text style={styles.h2}>Anteriores</Text>
            {past.map((b) => (
              <BookingRow key={b.id} booking={b} />
            ))}
          </>
        )}

        <Pressable
          onPress={() =>
            confirmAction('Apagar dados de teste?', 'Remove todas as reservas e salvos deste aparelho.', 'Apagar', resetAll)
          }
          style={styles.reset}>
          <Text style={styles.resetText}>Apagar dados de teste</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  wrap: { alignSelf: 'center', padding: PAGE_PADDING, paddingBottom: 120 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, letterSpacing: -0.5, marginBottom: 8 },
  h2: { fontSize: 15, fontWeight: '700', color: colors.textMuted, marginTop: 18, marginBottom: 10 },
  row: { marginBottom: 12 },
  emptyCta: { position: 'absolute', left: 40, right: 40, bottom: 140 },
  reset: { alignSelf: 'center', marginTop: 30, padding: 8 },
  resetText: { fontSize: 13, color: colors.textSubtle, textDecorationLine: 'underline' },
});
