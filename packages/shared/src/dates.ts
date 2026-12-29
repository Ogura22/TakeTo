import type { DateRange } from './types';

// Datas de calendário sempre como texto AAAA-MM-DD, sem fuso horário.

export function parseDay(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toIsoDay(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

export function todayIso(): string {
  return toIsoDay(new Date());
}

export function addDays(iso: string, days: number): string {
  const d = parseDay(iso);
  d.setDate(d.getDate() + days);
  return toIsoDay(d);
}

/** Quantidade de diárias de um período inclusivo (sáb → dom = 2). */
export function daysInRange(range: DateRange): number {
  return Math.round((parseDay(range.end).getTime() - parseDay(range.start).getTime()) / 86_400_000) + 1;
}

export function isInRange(iso: string, range: DateRange): boolean {
  return iso >= range.start && iso <= range.end;
}

export function rangesOverlap(a: DateRange, b: DateRange): boolean {
  return a.start <= b.end && b.start <= a.end;
}
