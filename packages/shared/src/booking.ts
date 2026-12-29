import { daysInRange, isInRange, rangesOverlap, todayIso } from './dates';
import { currencyOf } from './mock';
import type { Booking, BookingStatus, Currency, DateRange, Item, PickupMethod, Quote } from './types';

/** Taxa fixa de entrega até o endereço do locatário, na moeda da cidade. */
const DELIVERY_FEE_CENTS: Record<Currency, number> = { BRL: 2000, USD: 1000 };

export function deliveryFeeCents(item: Item): number {
  return DELIVERY_FEE_CENTS[currencyOf(item)];
}

export function quote(item: Item, range: DateRange, pickup: PickupMethod): Quote {
  const days = daysInRange(range);
  const subtotalCents = days * item.pricePerDayCents;
  const deliveryCents = pickup === 'entrega' ? deliveryFeeCents(item) : 0;
  return {
    days,
    subtotalCents,
    deliveryCents,
    totalCents: subtotalCents + deliveryCents,
    depositCents: item.depositCents,
  };
}

/** Reservas que ainda ocupam o calendário do item. */
const BLOCKING: BookingStatus[] = ['solicitada', 'aceita', 'paga', 'retirada'];

/** Períodos ocupados: os do anúncio mais as reservas ativas feitas no app. */
export function busyRanges(item: Item, bookings: Booking[]): DateRange[] {
  const mine = bookings.filter((b) => b.itemId === item.id && BLOCKING.includes(b.status)).map((b) => b.range);
  return [...item.bookedRanges, ...mine];
}

export function isDayBusy(iso: string, busy: DateRange[]): boolean {
  return busy.some((r) => isInRange(iso, r));
}

export function isRangeAvailable(range: DateRange, busy: DateRange[]): boolean {
  return range.start >= todayIso() && !busy.some((r) => rangesOverlap(range, r));
}

/** Caminho feliz de uma reserva, na ordem. */
export const BOOKING_FLOW: BookingStatus[] = ['solicitada', 'aceita', 'paga', 'retirada', 'devolvida', 'concluida'];

export const STATUS_LABEL: Record<BookingStatus, string> = {
  solicitada: 'Aguardando o dono',
  aceita: 'Aceita · falta pagar',
  paga: 'Paga · pronta para retirar',
  retirada: 'Com você',
  devolvida: 'Devolvida · em conferência',
  concluida: 'Concluída',
  cancelada: 'Cancelada',
  em_disputa: 'Em análise',
};

export const STEP_LABEL: Record<BookingStatus, string> = {
  solicitada: 'Solicitada',
  aceita: 'Aceita pelo dono',
  paga: 'Pagamento confirmado',
  retirada: 'Equipamento retirado',
  devolvida: 'Equipamento devolvido',
  concluida: 'Caução liberada',
  cancelada: 'Cancelada',
  em_disputa: 'Em análise',
};

export function nextStatus(status: BookingStatus): BookingStatus | null {
  const i = BOOKING_FLOW.indexOf(status);
  return i >= 0 && i < BOOKING_FLOW.length - 1 ? BOOKING_FLOW[i + 1] : null;
}

/** Só dá para cancelar antes de retirar o equipamento. */
export function canCancel(status: BookingStatus): boolean {
  return status === 'solicitada' || status === 'aceita' || status === 'paga';
}

export function isActive(status: BookingStatus): boolean {
  return status !== 'concluida' && status !== 'cancelada';
}
