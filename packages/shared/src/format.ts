import { daysInRange, parseDay } from './dates';
import type { Currency } from './types';

export type PriceLocale = 'pt-BR' | 'en-US';

const formatters = new Map<string, Intl.NumberFormat>();

/** Ex.: 6500 → "R$ 65"; em USD, "US$ 35" (pt-BR) ou "$35" (en-US). */
export function formatPrice(cents: number, currency: Currency = 'BRL', locale: PriceLocale = 'pt-BR'): string {
  const key = `${locale}:${currency}`;
  let fmt = formatters.get(key);
  if (!fmt) {
    fmt = new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 });
    formatters.set(key, fmt);
  }
  return fmt.format(cents / 100);
}

export function formatRating(rating: number): string {
  return rating.toFixed(1).replace('.', ',');
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace('.', ',')} km`;
}

export const WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
export const MONTHS_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const MONTHS_LONG = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

/** Ex.: "Sáb, 4 jan". */
export function formatDay(iso: string): string {
  const date = parseDay(iso);
  return `${WEEKDAYS_SHORT[date.getDay()]}, ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}

export function formatDays(days: number): string {
  return days === 1 ? '1 diária' : `${days} diárias`;
}

/** Ex.: "Sáb, 4 jan → Dom, 5 jan · 2 diárias" (datas inclusivas). */
export function formatDateRange(startIso: string, endIso: string): string {
  const days = daysInRange({ start: startIso, end: endIso });
  return `${formatDay(startIso)} → ${formatDay(endIso)} · ${formatDays(days)}`;
}
