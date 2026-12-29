import type { Category, Item, Owner, Review } from './types';

// Dados de exemplo até o back-end (Supabase) existir.

export const CATEGORIES: Category[] = [
  { id: 'surf', label: 'Surf', listTitle: 'Pranchas de surf', emoji: '🏄' },
  { id: 'bike', label: 'Bike', listTitle: 'Bikes', emoji: '🚲' },
  { id: 'sup', label: 'SUP', listTitle: 'Stand up paddle', emoji: '🛶' },
  { id: 'ski', label: 'Ski', listTitle: 'Ski e snowboard', emoji: '🎿' },
  { id: 'skate', label: 'Skate', listTitle: 'Skates', emoji: '🛹' },
  { id: 'camping', label: 'Camping', listTitle: 'Camping', emoji: '⛺' },
];

const marina: Owner = { id: 'u1', firstName: 'Marina', verified: true, responseTime: '~30 min', memberSince: 2023 };
const pedro: Owner = { id: 'u2', firstName: 'Pedro', verified: true, responseTime: '~1 h', memberSince: 2024 };
const julia: Owner = { id: 'u3', firstName: 'Júlia', verified: false, responseTime: '~3 h', memberSince: 2025 };
const caio: Owner = { id: 'u4', firstName: 'Caio', verified: true, responseTime: '~1 h', memberSince: 2022 };

const REVIEWS: Review[] = [
  { author: 'Lucas', rating: 5, date: '2026-12-14', text: 'Equipamento impecável e o dono super atencioso. Retirada rápida.' },
  { author: 'Fernanda', rating: 5, date: '2026-11-30', text: 'Exatamente como nas fotos. Já quero alugar de novo!' },
  { author: 'Rafael', rating: 4, date: '2026-11-02', text: 'Tudo certo, só atrasou uns 10 minutos na entrega.' },
];

type Base = Omit<Item, 'reviews' | 'bookedRanges' | 'includes'> & Partial<Pick<Item, 'bookedRanges' | 'includes'>>;

function item(base: Base): Item {
  return {
    bookedRanges: [],
    includes: [],
    ...base,
    reviews: REVIEWS.slice(0, base.reviewCount > 20 ? 3 : 2),
  };
}

export const ITEMS: Item[] = [
  item({
    id: 'i1', categoryId: 'surf', title: `Longboard 9'2" Epoxy`, neighborhood: 'Praia Mole',
    distanceKm: 1.2, lat: -27.6017, lng: -48.4326, pricePerDayCents: 6500, depositCents: 30000,
    rating: 4.9, reviewCount: 84, owner: marina, level: 'iniciante', highlight: 'Ideal para iniciantes',
    description: 'Longboard estável e com muita flutuação, perfeita para aprender ou para dias de onda pequena. Prancha revisada e parafinada antes de cada aluguel.',
    includes: ['Leash', 'Capa de transporte', 'Parafina'],
    instantBook: false, insuranceIncluded: true, delivery: true, photoCount: 4,
    placeholder: ['#38bdf8', '#0369a1'],
    bookedRanges: [{ start: '2027-01-09', end: '2027-01-11' }],
  }),
  item({
    id: 'i2', categoryId: 'surf', title: `Fish 5'8" Twin Fin`, neighborhood: 'Joaquina',
    distanceKm: 2.8, lat: -27.6285, lng: -48.4488, pricePerDayCents: 7000, depositCents: 40000,
    rating: 4.8, reviewCount: 31, owner: pedro, level: 'intermediario', highlight: 'Ótima para ondas pequenas',
    description: 'Fish rápida e divertida, com quilhas twin. Rende muito em ondas de meio metro a um metro.',
    includes: ['Leash', 'Quilhas'],
    instantBook: true, insuranceIncluded: true, delivery: false, photoCount: 3,
    placeholder: ['#6ee7b7', '#059669'],
    bookedRanges: [{ start: '2027-01-02', end: '2027-01-03' }],
  }),
  item({
    id: 'i3', categoryId: 'surf', title: `Softboard 8'0"`, neighborhood: 'Barra da Lagoa',
    distanceKm: 6.4, lat: -27.5745, lng: -48.4248, pricePerDayCents: 4500, depositCents: 15000,
    rating: 4.7, reviewCount: 52, owner: julia, level: 'iniciante', highlight: 'Leve e segura',
    description: 'Prancha de espuma, macia e segura para quem está começando ou para levar as crianças.',
    includes: ['Leash'],
    instantBook: true, insuranceIncluded: false, delivery: true, photoCount: 5,
    placeholder: ['#fcd34d', '#f97316'],
  }),
  item({
    id: 'i4', categoryId: 'surf', title: `Shortboard 6'0" PU`, neighborhood: 'Campeche',
    distanceKm: 9.1, lat: -27.6795, lng: -48.4805, pricePerDayCents: 9000, depositCents: 60000,
    rating: 5, reviewCount: 12, owner: caio, level: 'avancado', highlight: 'Para ondas com força',
    description: 'Shortboard de performance em PU, para surfistas experientes em ondas com força.',
    includes: ['Leash', 'Deck'],
    instantBook: false, insuranceIncluded: true, delivery: false, photoCount: 2,
    placeholder: ['#c4b5fd', '#6d28d9'],
  }),
  item({
    id: 'i5', categoryId: 'bike', title: 'Mountain bike aro 29', neighborhood: 'Lagoa da Conceição',
    distanceKm: 3.5, lat: -27.6012, lng: -48.4737, pricePerDayCents: 8000, depositCents: 50000,
    rating: 4.9, reviewCount: 40, owner: pedro, highlight: 'Suspensão dianteira',
    description: 'MTB aro 29 com 21 marchas e suspensão dianteira. Ótima para as trilhas da Lagoa e do Costão.',
    includes: ['Capacete', 'Cadeado', 'Bomba de ar'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 4,
    placeholder: ['#86efac', '#15803d'],
  }),
  item({
    id: 'i6', categoryId: 'bike', title: 'Speed carbono', neighborhood: 'Centro',
    distanceKm: 0.8, lat: -27.5954, lng: -48.548, pricePerDayCents: 15000, depositCents: 150000,
    rating: 4.6, reviewCount: 9, owner: caio, highlight: 'Tamanho 54',
    description: 'Speed de carbono, tamanho 54, grupo Shimano 105. Pedal clip incluso.',
    includes: ['Pedal clip', 'Ciclocomputador'],
    instantBook: false, insuranceIncluded: true, delivery: false, photoCount: 3,
    placeholder: ['#fda4af', '#be123c'],
  }),
  item({
    id: 'i7', categoryId: 'sup', title: `SUP inflável 10'6"`, neighborhood: 'Lagoa da Conceição',
    distanceKm: 3.9, lat: -27.5968, lng: -48.4702, pricePerDayCents: 9000, depositCents: 50000,
    rating: 4.8, reviewCount: 27, owner: marina, highlight: 'Remo e colete inclusos',
    description: 'SUP inflável estável, cabe no porta-malas. Vem com tudo para entrar na água.',
    includes: ['Remo', 'Colete', 'Bomba', 'Mochila'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 4,
    placeholder: ['#67e8f9', '#0e7490'],
  }),
  item({
    id: 'i8', categoryId: 'skate', title: 'Longboard de skate 41"', neighborhood: 'Trindade',
    distanceKm: 2.1, lat: -27.5885, lng: -48.5225, pricePerDayCents: 3000, depositCents: 10000,
    rating: 4.5, reviewCount: 18, owner: julia, highlight: 'Rodas macias',
    description: 'Longboard para downhill leve e cruising, com rodas macias que absorvem bem o asfalto.',
    includes: ['Capacete'],
    instantBook: true, insuranceIncluded: false, delivery: false, photoCount: 2,
    placeholder: ['#fde68a', '#b45309'],
  }),
  item({
    id: 'i9', categoryId: 'camping', title: 'Barraca 4 pessoas', neighborhood: 'Rio Tavares',
    distanceKm: 7.3, lat: -27.6452, lng: -48.4801, pricePerDayCents: 5000, depositCents: 20000,
    rating: 4.7, reviewCount: 22, owner: caio, highlight: 'Impermeável',
    description: 'Barraca iglu para 4 pessoas, coluna d’água de 2.000 mm. Montagem em 10 minutos.',
    includes: ['Estacas', 'Sobreteto', 'Bolsa'],
    instantBook: false, insuranceIncluded: false, delivery: true, photoCount: 3,
    placeholder: ['#bef264', '#4d7c0f'],
  }),
];

export function getItem(id: string): Item | undefined {
  return ITEMS.find((i) => i.id === id);
}

export function categoryOf(item: Item): Category {
  return CATEGORIES.find((c) => c.id === item.categoryId) ?? CATEGORIES[0];
}
