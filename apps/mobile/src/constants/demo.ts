// Valores fixos enquanto não existem login e seletor de datas.
// A cidade fica no store (useStore().city), escolhida pelo seletor.
export const DEMO = {
  userInitial: 'R',
  dates: { start: '2027-01-02', end: '2027-01-03' },
} as const;
