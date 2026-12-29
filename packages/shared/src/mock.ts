import { formatPrice } from './format';
import type { Category, City, CityId, Currency, Item, Owner, Review } from './types';

// Dados de exemplo até o back-end (Supabase) existir.

export const CITIES: City[] = [
  { id: 'rj', name: 'Rio de Janeiro, RJ', short: 'Rio de Janeiro', lat: -22.9519, lng: -43.2105, currency: 'BRL' },
  { id: 'sp', name: 'São Paulo, SP', short: 'São Paulo', lat: -23.5613, lng: -46.6565, currency: 'BRL' },
  { id: 'floripa', name: 'Florianópolis, SC', short: 'Florianópolis', lat: -27.6, lng: -48.49, currency: 'BRL' },
  { id: 'malibu', name: 'Malibu, Califórnia', short: 'Malibu', lat: 34.03, lng: -118.75, currency: 'USD' },
  { id: 'aspen', name: 'Aspen, Colorado', short: 'Aspen', lat: 39.19, lng: -106.84, currency: 'USD' },
];

export function getCity(id: CityId): City {
  return CITIES.find((c) => c.id === id) ?? CITIES[0];
}

/** Moeda do item: a da cidade onde ele está anunciado. */
export function currencyOf(item: Item): Currency {
  return getCity(item.cityId).currency;
}

/** Valor em centavos na moeda do item; sem valor, a diária. Ex.: "R$ 65" ou "US$ 35". */
export function formatItemPrice(item: Item, cents: number = item.pricePerDayCents): string {
  return formatPrice(cents, currencyOf(item));
}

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
const bia: Owner = { id: 'u5', firstName: 'Bia', verified: true, responseTime: '~20 min', memberSince: 2024 };
const lu: Owner = { id: 'u7', firstName: 'Lu', verified: true, responseTime: '~15 min', memberSince: 2022 };
const gui: Owner = { id: 'u8', firstName: 'Gui', verified: false, responseTime: '~2 h', memberSince: 2025 };
const jake: Owner = { id: 'u9', firstName: 'Jake', verified: true, responseTime: '~1 h', memberSince: 2024 };
const emily: Owner = { id: 'u10', firstName: 'Emily', verified: true, responseTime: '~30 min', memberSince: 2023 };
const nate: Owner = { id: 'u11', firstName: 'Nate', verified: true, responseTime: '~2 h', memberSince: 2025 };
const rafa: Owner = { id: 'u6', firstName: 'Rafa', verified: true, responseTime: '~2 h', memberSince: 2023 };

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
  // ---------------- Rio de Janeiro ----------------
  item({
    id: 'i1', cityId: 'rj', categoryId: 'surf', title: `Longboard 9'2" Epoxy`, neighborhood: 'Arpoador',
    distanceKm: 1.2, lat: -22.9884, lng: -43.1932, pricePerDayCents: 6500, depositCents: 30000,
    rating: 4.9, reviewCount: 84, owner: marina, level: 'iniciante', highlight: 'Ideal para iniciantes',
    description: 'Longboard estável e com muita flutuação, perfeita para aprender no Arpoador ou para dias de onda pequena. Revisada e parafinada antes de cada aluguel.',
    includes: ['Leash', 'Capa de transporte', 'Parafina'],
    instantBook: false, insuranceIncluded: true, delivery: true, photoCount: 4,
    placeholder: ['#38bdf8', '#0369a1'],
    bookedRanges: [{ start: '2027-01-09', end: '2027-01-11' }],
  }),
  item({
    id: 'i2', cityId: 'rj', categoryId: 'surf', title: `Fish 5'8" Twin Fin`, neighborhood: 'Barra da Tijuca',
    distanceKm: 4.8, lat: -23.0105, lng: -43.365, pricePerDayCents: 7000, depositCents: 40000,
    rating: 4.8, reviewCount: 31, owner: pedro, level: 'intermediario', highlight: 'Ótima para ondas pequenas',
    description: 'Fish rápida e divertida, com quilhas twin. Rende muito nas ondas de meio metro a um metro da Barra.',
    includes: ['Leash', 'Quilhas'],
    instantBook: true, insuranceIncluded: true, delivery: false, photoCount: 3,
    placeholder: ['#6ee7b7', '#059669'],
    bookedRanges: [{ start: '2027-01-02', end: '2027-01-03' }],
  }),
  item({
    id: 'i3', cityId: 'rj', categoryId: 'surf', title: `Softboard 8'0"`, neighborhood: 'Recreio',
    distanceKm: 8.4, lat: -23.0262, lng: -43.463, pricePerDayCents: 4500, depositCents: 15000,
    rating: 4.7, reviewCount: 52, owner: julia, level: 'iniciante', highlight: 'Leve e segura',
    description: 'Prancha de espuma, macia e segura para quem está começando ou para levar as crianças à Macumba.',
    includes: ['Leash'],
    instantBook: true, insuranceIncluded: false, delivery: true, photoCount: 5,
    placeholder: ['#fcd34d', '#f97316'],
  }),
  item({
    id: 'i4', cityId: 'rj', categoryId: 'surf', title: `Shortboard 6'0" PU`, neighborhood: 'Prainha',
    distanceKm: 11.1, lat: -23.041, lng: -43.506, pricePerDayCents: 9000, depositCents: 60000,
    rating: 5, reviewCount: 12, owner: caio, level: 'avancado', highlight: 'Para ondas com força',
    description: 'Shortboard de performance em PU, para surfistas experientes nas ondas fortes da Prainha.',
    includes: ['Leash', 'Deck'],
    instantBook: false, insuranceIncluded: true, delivery: false, photoCount: 2,
    placeholder: ['#c4b5fd', '#6d28d9'],
  }),
  item({
    id: 'i5', cityId: 'rj', categoryId: 'sup', title: `SUP inflável 10'6"`, neighborhood: 'Lagoa Rodrigo de Freitas',
    distanceKm: 2.3, lat: -22.9711, lng: -43.2105, pricePerDayCents: 9000, depositCents: 50000,
    rating: 4.8, reviewCount: 27, owner: marina, highlight: 'Remo e colete inclusos',
    description: 'SUP inflável estável, cabe no porta-malas. Perfeito para a Lagoa ou para o mar calmo da Urca.',
    includes: ['Remo', 'Colete', 'Bomba', 'Mochila'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 4,
    placeholder: ['#67e8f9', '#0e7490'],
  }),
  item({
    id: 'i6', cityId: 'rj', categoryId: 'bike', title: 'Mountain bike aro 29', neighborhood: 'Alto da Boa Vista',
    distanceKm: 6.5, lat: -22.9625, lng: -43.279, pricePerDayCents: 8000, depositCents: 50000,
    rating: 4.9, reviewCount: 40, owner: pedro, highlight: 'Suspensão dianteira',
    description: 'MTB aro 29 com 21 marchas e suspensão dianteira. Ótima para as trilhas da Floresta da Tijuca.',
    includes: ['Capacete', 'Cadeado', 'Bomba de ar'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 4,
    placeholder: ['#86efac', '#15803d'],
  }),
  item({
    id: 'i7', cityId: 'rj', categoryId: 'bike', title: 'Bike urbana elétrica', neighborhood: 'Botafogo',
    distanceKm: 1.9, lat: -22.951, lng: -43.1825, pricePerDayCents: 12000, depositCents: 100000,
    rating: 4.7, reviewCount: 19, owner: bia, highlight: 'Autonomia de 60 km',
    description: 'Bike elétrica com pedal assistido, ideal para o Aterro do Flamengo e a orla até Copacabana.',
    includes: ['Capacete', 'Carregador', 'Cadeado'],
    instantBook: false, insuranceIncluded: true, delivery: true, photoCount: 3,
    placeholder: ['#fda4af', '#be123c'],
  }),
  item({
    id: 'i8', cityId: 'rj', categoryId: 'camping', title: 'Barraca 4 pessoas', neighborhood: 'Tijuca',
    distanceKm: 5.2, lat: -22.925, lng: -43.233, pricePerDayCents: 5000, depositCents: 20000,
    rating: 4.7, reviewCount: 22, owner: caio, highlight: 'Impermeável',
    description: 'Barraca iglu para 4 pessoas, coluna d’água de 2.000 mm. Boa para Ilha Grande e Paraty.',
    includes: ['Estacas', 'Sobreteto', 'Bolsa'],
    instantBook: false, insuranceIncluded: false, delivery: true, photoCount: 3,
    placeholder: ['#bef264', '#4d7c0f'],
  }),

  // ---------------- São Paulo ----------------
  item({
    id: 'i9', cityId: 'sp', categoryId: 'surf', title: `Funboard 7'2"`, neighborhood: 'Pinheiros',
    distanceKm: 3.1, lat: -23.567, lng: -46.692, pricePerDayCents: 6000, depositCents: 30000,
    rating: 4.8, reviewCount: 23, owner: rafa, level: 'iniciante', highlight: 'Para levar ao litoral',
    description: 'Funboard versátil para a viagem a Maresias, Ubatuba ou Guarujá. Vem com capa acolchoada e rack macio para o carro.',
    includes: ['Leash', 'Capa acolchoada', 'Rack macio'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 3,
    placeholder: ['#7dd3fc', '#0284c7'],
  }),
  item({
    id: 'i10', cityId: 'sp', categoryId: 'bike', title: 'Speed carbono', neighborhood: 'Cidade Universitária',
    distanceKm: 6.8, lat: -23.56, lng: -46.73, pricePerDayCents: 15000, depositCents: 150000,
    rating: 4.6, reviewCount: 9, owner: caio, highlight: 'Tamanho 54',
    description: 'Speed de carbono, tamanho 54, grupo Shimano 105. Perfeita para os treinos na USP.',
    includes: ['Pedal clip', 'Ciclocomputador'],
    instantBook: false, insuranceIncluded: true, delivery: false, photoCount: 3,
    placeholder: ['#fb7185', '#9f1239'],
  }),
  item({
    id: 'i11', cityId: 'sp', categoryId: 'bike', title: 'Bike urbana aro 26', neighborhood: 'Ibirapuera',
    distanceKm: 3.4, lat: -23.5874, lng: -46.6576, pricePerDayCents: 4000, depositCents: 20000,
    rating: 4.8, reviewCount: 61, owner: bia, highlight: 'Cestinha e 7 marchas',
    description: 'Bike confortável para passear no Ibirapuera e pedalar na ciclovia da Paulista.',
    includes: ['Capacete', 'Cadeado'],
    instantBook: true, insuranceIncluded: false, delivery: true, photoCount: 3,
    placeholder: ['#a7f3d0', '#047857'],
  }),
  item({
    id: 'i12', cityId: 'sp', categoryId: 'skate', title: 'Longboard de skate 41"', neighborhood: 'Consolação',
    distanceKm: 1.1, lat: -23.5486, lng: -46.644, pricePerDayCents: 3000, depositCents: 10000,
    rating: 4.5, reviewCount: 18, owner: julia, highlight: 'Rodas macias',
    description: 'Longboard para cruising, com rodas macias que absorvem bem o asfalto. Retirada perto da Praça Roosevelt.',
    includes: ['Capacete'],
    instantBook: true, insuranceIncluded: false, delivery: false, photoCount: 2,
    placeholder: ['#fde68a', '#b45309'],
  }),
  item({
    id: 'i13', cityId: 'sp', categoryId: 'skate', title: 'Skate street completo', neighborhood: 'Vila Mariana',
    distanceKm: 3.2, lat: -23.589, lng: -46.634, pricePerDayCents: 2500, depositCents: 8000,
    rating: 4.6, reviewCount: 14, owner: rafa, highlight: 'Shape maple 8"',
    description: 'Skate street montado, shape maple 8", trucks e rolamentos novos. Bom para a pista do Ibirapuera.',
    includes: ['Capacete', 'Joelheiras'],
    instantBook: true, insuranceIncluded: false, delivery: false, photoCount: 2,
    placeholder: ['#fca5a5', '#b91c1c'],
  }),
  item({
    id: 'i14', cityId: 'sp', categoryId: 'sup', title: 'SUP rígido 11\'', neighborhood: 'Represa Guarapiranga',
    distanceKm: 16.5, lat: -23.7, lng: -46.73, pricePerDayCents: 8000, depositCents: 60000,
    rating: 4.7, reviewCount: 11, owner: pedro, highlight: 'Retirada na beira da represa',
    description: 'SUP rígido e estável, guardado na beira da Guarapiranga: é só retirar e entrar na água.',
    includes: ['Remo', 'Colete', 'Leash'],
    instantBook: false, insuranceIncluded: true, delivery: false, photoCount: 3,
    placeholder: ['#5eead4', '#0f766e'],
  }),
  item({
    id: 'i15', cityId: 'sp', categoryId: 'ski', title: 'Kit snowboard 152 cm', neighborhood: 'Moema',
    distanceKm: 5.6, lat: -23.6, lng: -46.665, pricePerDayCents: 11000, depositCents: 120000,
    rating: 4.9, reviewCount: 16, owner: marina, highlight: 'Para a viagem a Bariloche',
    description: 'Prancha de snowboard 152 cm com fixações e bota 41. Leve na viagem e economize o aluguel na estação.',
    includes: ['Fixações', 'Bota 41', 'Capa de viagem'],
    instantBook: false, insuranceIncluded: true, delivery: true, photoCount: 3,
    placeholder: ['#bfdbfe', '#1d4ed8'],
  }),
  item({
    id: 'i16', cityId: 'sp', categoryId: 'camping', title: 'Kit camping 2 pessoas', neighborhood: 'Vila Madalena',
    distanceKm: 3.9, lat: -23.556, lng: -46.69, pricePerDayCents: 7000, depositCents: 25000,
    rating: 4.8, reviewCount: 29, owner: bia, highlight: 'Barraca, sacos e fogareiro',
    description: 'Tudo para um fim de semana na Serra da Mantiqueira: barraca, 2 sacos de dormir, isolantes e fogareiro.',
    includes: ['Barraca', '2 sacos de dormir', '2 isolantes', 'Fogareiro'],
    instantBook: true, insuranceIncluded: false, delivery: true, photoCount: 4,
    placeholder: ['#d9f99d', '#3f6212'],
  }),

  // ---------------- Florianópolis ----------------
  item({
    id: 'i17', cityId: 'floripa', categoryId: 'surf', title: `Longboard 9'0" Single Fin`, neighborhood: 'Praia Mole',
    distanceKm: 1.4, lat: -27.6017, lng: -48.4326, pricePerDayCents: 6000, depositCents: 30000,
    rating: 4.9, reviewCount: 63, owner: lu, level: 'iniciante', highlight: 'Clássica e estável',
    description: 'Longboard single fin com bastante remada, ótima para as manhãs de mar pequeno na Praia Mole. Entrego na areia.',
    includes: ['Leash', 'Parafina', 'Capa'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 3,
    placeholder: ['#fde68a', '#d97706'],
  }),
  item({
    id: 'i18', cityId: 'floripa', categoryId: 'surf', title: `Fish 5'10" Quad`, neighborhood: 'Joaquina',
    distanceKm: 3.1, lat: -27.6285, lng: -48.4488, pricePerDayCents: 7000, depositCents: 40000,
    rating: 4.8, reviewCount: 24, owner: gui, level: 'intermediario', highlight: 'Rápida nas ondas cheias',
    description: 'Fish quadriquilha que corre muito nas ondas cheias da Joaquina. Bom volume para quem já fica de pé com facilidade.',
    includes: ['Leash', 'Quilhas'],
    instantBook: false, insuranceIncluded: true, delivery: false, photoCount: 3,
    placeholder: ['#fca5a5', '#b91c1c'],
    bookedRanges: [{ start: '2027-01-05', end: '2027-01-07' }],
  }),
  item({
    id: 'i19', cityId: 'floripa', categoryId: 'surf', title: `Softboard 7'6"`, neighborhood: 'Barra da Lagoa',
    distanceKm: 6.4, lat: -27.5745, lng: -48.4248, pricePerDayCents: 4000, depositCents: 15000,
    rating: 4.7, reviewCount: 41, owner: lu, level: 'iniciante', highlight: 'Para a primeira onda',
    description: 'Prancha de espuma leve e segura, ideal para aprender no canto protegido da Barra da Lagoa.',
    includes: ['Leash'],
    instantBook: true, insuranceIncluded: false, delivery: true, photoCount: 2,
    placeholder: ['#7dd3fc', '#0284c7'],
  }),
  item({
    id: 'i20', cityId: 'floripa', categoryId: 'surf', title: 'Bodyboard 42"', neighborhood: 'Campeche',
    distanceKm: 9.1, lat: -27.6795, lng: -48.4805, pricePerDayCents: 2500, depositCents: 10000,
    rating: 4.6, reviewCount: 18, owner: gui, highlight: 'Com pé de pato',
    description: 'Bodyboard com núcleo de polipropileno e pé de pato tamanho 40/41. Diversão garantida no Campeche.',
    includes: ['Leash de pulso', 'Pé de pato'],
    instantBook: true, insuranceIncluded: false, delivery: false, photoCount: 2,
    placeholder: ['#f9a8d4', '#be185d'],
  }),
  item({
    id: 'i21', cityId: 'floripa', categoryId: 'sup', title: `SUP 10'6" com remo`, neighborhood: 'Lagoa da Conceição',
    distanceKm: 3.9, lat: -27.5968, lng: -48.4702, pricePerDayCents: 8500, depositCents: 50000,
    rating: 4.9, reviewCount: 35, owner: lu, highlight: 'Retirada na beira da Lagoa',
    description: 'SUP estável para remar na Lagoa da Conceição até a Costa da Lagoa. Retire já na água, perto da Avenida das Rendeiras.',
    includes: ['Remo', 'Colete', 'Leash'],
    instantBook: true, insuranceIncluded: true, delivery: false, photoCount: 3,
    placeholder: ['#5eead4', '#0f766e'],
  }),
  item({
    id: 'i22', cityId: 'floripa', categoryId: 'bike', title: 'Mountain bike aro 26', neighborhood: 'Lagoa da Conceição',
    distanceKm: 3.5, lat: -27.6012, lng: -48.4737, pricePerDayCents: 6000, depositCents: 40000,
    rating: 4.7, reviewCount: 21, owner: gui, highlight: 'Boa para as trilhas da ilha',
    description: 'MTB com suspensão dianteira e 24 marchas. Encara a trilha da Costa da Lagoa e as subidas do Morro da Lagoa.',
    includes: ['Capacete', 'Cadeado'],
    instantBook: false, insuranceIncluded: true, delivery: true, photoCount: 3,
    placeholder: ['#bef264', '#4d7c0f'],
  }),
  item({
    id: 'i23', cityId: 'floripa', categoryId: 'bike', title: 'Bike de passeio', neighborhood: 'Santo Antônio de Lisboa',
    distanceKm: 12.8, lat: -27.5065, lng: -48.5195, pricePerDayCents: 4000, depositCents: 25000,
    rating: 4.8, reviewCount: 15, owner: lu, highlight: 'Para o pôr do sol na baía',
    description: 'Bike confortável para pedalar pela orla de Santo Antônio de Lisboa e Sambaqui no fim da tarde.',
    includes: ['Cadeado', 'Cestinha'],
    instantBook: true, insuranceIncluded: false, delivery: true, photoCount: 2,
    placeholder: ['#93c5fd', '#1d4ed8'],
  }),
  item({
    id: 'i24', cityId: 'floripa', categoryId: 'camping', title: 'Barraca 3 pessoas', neighborhood: 'Rio Tavares',
    distanceKm: 7.3, lat: -27.6452, lng: -48.4801, pricePerDayCents: 4500, depositCents: 20000,
    rating: 4.6, reviewCount: 12, owner: gui, highlight: 'Montagem em 5 minutos',
    description: 'Barraca leve para 3 pessoas, perfeita para acampar na Lagoinha do Leste ou em Naufragados.',
    includes: ['Estacas', 'Sobreteto', 'Bolsa'],
    instantBook: false, insuranceIncluded: false, delivery: true, photoCount: 2,
    placeholder: ['#d6d3d1', '#57534e'],
  }),

  // ---------------- Malibu ----------------
  item({
    id: 'i25', cityId: 'malibu', categoryId: 'surf', title: `Longboard 9'6" Noserider`, neighborhood: 'Surfrider Beach',
    distanceKm: 1.1, lat: 34.0353, lng: -118.6789, pricePerDayCents: 3500, depositCents: 30000,
    rating: 4.9, reviewCount: 47, owner: jake, level: 'intermediario', highlight: 'Feita para a onda de Malibu',
    description: 'Longboard clássica de bico largo, perfeita para as direitas longas de Surfrider Beach. Entrego no estacionamento do píer.',
    includes: ['Leash', 'Parafina', 'Capa'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 3,
    placeholder: ['#fdba74', '#c2410c'],
  }),
  item({
    id: 'i26', cityId: 'malibu', categoryId: 'surf', title: `Shortboard 6'2" Performance`, neighborhood: 'Zuma Beach',
    distanceKm: 9.8, lat: 34.0158, lng: -118.8228, pricePerDayCents: 3000, depositCents: 30000,
    rating: 4.8, reviewCount: 22, owner: emily, level: 'avancado', highlight: 'Para o beach break de Zuma',
    description: 'Shortboard leve e responsiva para as ondas cavadas de Zuma. Bom volume para quem já surfa com manobras.',
    includes: ['Leash', 'Deck', 'Quilhas'],
    instantBook: false, insuranceIncluded: true, delivery: false, photoCount: 2,
    placeholder: ['#93c5fd', '#1e40af'],
    bookedRanges: [{ start: '2027-01-08', end: '2027-01-10' }],
  }),
  item({
    id: 'i27', cityId: 'malibu', categoryId: 'sup', title: `SUP 11' All Around`, neighborhood: 'Paradise Cove',
    distanceKm: 4.6, lat: 34.0189, lng: -118.7883, pricePerDayCents: 4500, depositCents: 40000,
    rating: 4.9, reviewCount: 31, owner: emily, highlight: 'Mar calmo e golfinhos',
    description: 'SUP estável para remar na enseada de Paradise Cove, onde o mar costuma ser liso pela manhã. Às vezes aparecem golfinhos.',
    includes: ['Remo', 'Colete', 'Leash'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 2,
    placeholder: ['#67e8f9', '#155e75'],
  }),
  item({
    id: 'i28', cityId: 'malibu', categoryId: 'bike', title: 'Bike cruiser de praia', neighborhood: 'Malibu Pier',
    distanceKm: 0.6, lat: 34.0377, lng: -118.6773, pricePerDayCents: 2000, depositCents: 15000,
    rating: 4.7, reviewCount: 19, owner: jake, highlight: 'Para pedalar pela PCH',
    description: 'Cruiser confortável com guidão alto, ótima para ir do píer até os cafés da Pacific Coast Highway.',
    includes: ['Cadeado', 'Capacete', 'Cestinha'],
    instantBook: true, insuranceIncluded: false, delivery: true, photoCount: 2,
    placeholder: ['#fde047', '#a16207'],
  }),

  // ---------------- Aspen ----------------
  item({
    id: 'i29', cityId: 'aspen', categoryId: 'ski', title: 'Kit ski 170 cm', neighborhood: 'Aspen Mountain',
    distanceKm: 0.8, lat: 39.1868, lng: -106.8182, pricePerDayCents: 6500, depositCents: 60000,
    rating: 4.9, reviewCount: 58, owner: nate, level: 'intermediario', highlight: 'Esquis, botas e bastões',
    description: 'Kit completo all-mountain: esquis 170 cm, botas (tamanho a combinar) e bastões. Retire a duas quadras da gôndola.',
    includes: ['Esquis', 'Botas', 'Bastões', 'Capacete'],
    instantBook: true, insuranceIncluded: true, delivery: true, photoCount: 3,
    placeholder: ['#e0f2fe', '#0369a1'],
    bookedRanges: [{ start: '2027-01-02', end: '2027-01-04' }],
  }),
  item({
    id: 'i30', cityId: 'aspen', categoryId: 'ski', title: 'Snowboard 156 cm', neighborhood: 'Snowmass',
    distanceKm: 13.5, lat: 39.2084, lng: -106.9495, pricePerDayCents: 5500, depositCents: 50000,
    rating: 4.8, reviewCount: 26, owner: emily, level: 'intermediario', highlight: 'Com botas e bindings',
    description: 'Prancha de snowboard all-mountain com bindings regulados. Ideal para as pistas largas de Snowmass.',
    includes: ['Prancha', 'Botas', 'Bindings'],
    instantBook: false, insuranceIncluded: true, delivery: true, photoCount: 2,
    placeholder: ['#ddd6fe', '#5b21b6'],
  }),
  item({
    id: 'i31', cityId: 'aspen', categoryId: 'bike', title: 'Mountain bike full suspension', neighborhood: 'Smuggler Mountain',
    distanceKm: 2.4, lat: 39.1965, lng: -106.8052, pricePerDayCents: 7500, depositCents: 70000,
    rating: 4.9, reviewCount: 17, owner: nate, highlight: 'Para as trilhas do verão',
    description: 'MTB com suspensão dianteira e traseira para as trilhas de Smuggler e Hunter Creek, de junho a outubro.',
    includes: ['Capacete', 'Kit de reparo', 'Bomba'],
    instantBook: false, insuranceIncluded: true, delivery: false, photoCount: 2,
    placeholder: ['#bbf7d0', '#166534'],
  }),
  item({
    id: 'i32', cityId: 'aspen', categoryId: 'camping', title: 'Barraca 2 pessoas 4 estações', neighborhood: 'Maroon Bells',
    distanceKm: 14.2, lat: 39.0987, lng: -106.9411, pricePerDayCents: 3000, depositCents: 25000,
    rating: 4.7, reviewCount: 11, owner: jake, highlight: 'Aguenta frio e vento',
    description: 'Barraca leve para 2 pessoas, feita para montanha: aguenta vento e noites frias perto dos lagos de Maroon Bells.',
    includes: ['Estacas', 'Sobreteto', 'Footprint'],
    instantBook: true, insuranceIncluded: false, delivery: true, photoCount: 2,
    placeholder: ['#d9f99d', '#365314'],
  }),
];

export function getItem(id: string): Item | undefined {
  return ITEMS.find((i) => i.id === id);
}

export function categoryOf(item: Item): Category {
  return CATEGORIES.find((c) => c.id === item.categoryId) ?? CATEGORIES[0];
}
