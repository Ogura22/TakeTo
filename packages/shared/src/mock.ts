import type { Category, Item } from './types';

// Dados de exemplo até o back-end (Supabase) existir.

export const CATEGORIES: Category[] = [
  { id: 'surf', label: 'Surf', listTitle: 'Pranchas de surf', emoji: '🏄' },
  { id: 'bike', label: 'Bike', listTitle: 'Bikes', emoji: '🚲' },
  { id: 'sup', label: 'SUP', listTitle: 'Stand up paddle', emoji: '🛶' },
  { id: 'ski', label: 'Ski', listTitle: 'Ski e snowboard', emoji: '🎿' },
  { id: 'skate', label: 'Skate', listTitle: 'Skates', emoji: '🛹' },
  { id: 'camping', label: 'Camping', listTitle: 'Camping', emoji: '⛺' },
];

const marina = { id: 'u1', firstName: 'Marina', verified: true };
const pedro = { id: 'u2', firstName: 'Pedro', verified: true };
const julia = { id: 'u3', firstName: 'Júlia', verified: false };
const caio = { id: 'u4', firstName: 'Caio', verified: true };

export const ITEMS: Item[] = [
  {
    id: 'i1', categoryId: 'surf', title: `Longboard 9'2" Epoxy`, neighborhood: 'Praia Mole',
    distanceKm: 1.2, pricePerDayCents: 6500, rating: 4.9, reviewCount: 84, owner: marina,
    level: 'iniciante', highlight: 'Ideal para iniciantes', instantBook: false,
    insuranceIncluded: true, delivery: true, photoCount: 4, placeholder: ['#38bdf8', '#0369a1'],
  },
  {
    id: 'i2', categoryId: 'surf', title: `Fish 5'8" Twin Fin`, neighborhood: 'Joaquina',
    distanceKm: 2.8, pricePerDayCents: 7000, rating: 4.8, reviewCount: 31, owner: pedro,
    level: 'intermediario', highlight: 'Ótima para ondas pequenas', instantBook: true,
    insuranceIncluded: true, delivery: false, photoCount: 3, placeholder: ['#6ee7b7', '#059669'],
  },
  {
    id: 'i3', categoryId: 'surf', title: `Softboard 8'0"`, neighborhood: 'Barra da Lagoa',
    distanceKm: 6.4, pricePerDayCents: 4500, rating: 4.7, reviewCount: 52, owner: julia,
    level: 'iniciante', highlight: 'Leve e segura', instantBook: true,
    insuranceIncluded: false, delivery: true, photoCount: 5, placeholder: ['#fcd34d', '#f97316'],
  },
  {
    id: 'i4', categoryId: 'surf', title: `Shortboard 6'0" PU`, neighborhood: 'Campeche',
    distanceKm: 9.1, pricePerDayCents: 9000, rating: 5, reviewCount: 12, owner: caio,
    level: 'avancado', highlight: 'Para ondas com força', instantBook: false,
    insuranceIncluded: true, delivery: false, photoCount: 2, placeholder: ['#c4b5fd', '#6d28d9'],
  },
  {
    id: 'i5', categoryId: 'bike', title: 'Mountain bike aro 29', neighborhood: 'Lagoa da Conceição',
    distanceKm: 3.5, pricePerDayCents: 8000, rating: 4.9, reviewCount: 40, owner: pedro,
    highlight: 'Suspensão dianteira', instantBook: true, insuranceIncluded: true,
    delivery: true, photoCount: 4, placeholder: ['#86efac', '#15803d'],
  },
  {
    id: 'i6', categoryId: 'bike', title: 'Speed carbono', neighborhood: 'Centro',
    distanceKm: 0.8, pricePerDayCents: 15000, rating: 4.6, reviewCount: 9, owner: caio,
    highlight: 'Tamanho 54', instantBook: false, insuranceIncluded: true,
    delivery: false, photoCount: 3, placeholder: ['#fda4af', '#be123c'],
  },
  {
    id: 'i7', categoryId: 'sup', title: 'SUP inflável 10\'6"', neighborhood: 'Lagoa da Conceição',
    distanceKm: 3.9, pricePerDayCents: 9000, rating: 4.8, reviewCount: 27, owner: marina,
    highlight: 'Remo e colete inclusos', instantBook: true, insuranceIncluded: true,
    delivery: true, photoCount: 4, placeholder: ['#67e8f9', '#0e7490'],
  },
  {
    id: 'i8', categoryId: 'skate', title: 'Longboard de skate 41"', neighborhood: 'Trindade',
    distanceKm: 2.1, pricePerDayCents: 3000, rating: 4.5, reviewCount: 18, owner: julia,
    highlight: 'Rodas macias', instantBook: true, insuranceIncluded: false,
    delivery: false, photoCount: 2, placeholder: ['#fde68a', '#b45309'],
  },
  {
    id: 'i9', categoryId: 'camping', title: 'Barraca 4 pessoas', neighborhood: 'Rio Tavares',
    distanceKm: 7.3, pricePerDayCents: 5000, rating: 4.7, reviewCount: 22, owner: caio,
    highlight: 'Impermeável', instantBook: false, insuranceIncluded: false,
    delivery: true, photoCount: 3, placeholder: ['#bef264', '#4d7c0f'],
  },
];
