// Tipos de domínio compartilhados entre o app e o futuro site/painel.

export type CategoryId = 'surf' | 'bike' | 'sup' | 'ski' | 'skate' | 'camping';

export type Category = {
  id: CategoryId;
  label: string;
  /** Título da lista de resultados, ex.: "Pranchas de surf". */
  listTitle: string;
  emoji: string;
};

export type CityId = 'rj' | 'sp' | 'floripa' | 'malibu' | 'aspen';

/** Moeda em que os preços de uma cidade são anunciados e cobrados. */
export type Currency = 'BRL' | 'USD';

export type City = {
  id: CityId;
  /** Ex.: "Rio de Janeiro, RJ". */
  name: string;
  short: string;
  lat: number;
  lng: number;
  currency: Currency;
};

export type Owner = {
  id: string;
  firstName: string;
  verified: boolean;
  /** Tempo típico de resposta, ex.: "~1 h". */
  responseTime: string;
  memberSince: number;
};

export type ItemLevel = 'iniciante' | 'intermediario' | 'avancado';

/** Datas no formato AAAA-MM-DD, ambas inclusivas. */
export type DateRange = { start: string; end: string };

export type Review = { author: string; rating: number; date: string; text: string };

export type Item = {
  id: string;
  categoryId: CategoryId;
  cityId: CityId;
  title: string;
  /** Bairro ou praia onde o dono entrega/retira. */
  neighborhood: string;
  distanceKm: number;
  /** Localização aproximada: o endereço exato só vai após a reserva. */
  lat: number;
  lng: number;
  /** Preço por dia em centavos da moeda da cidade, já com as taxas da plataforma. */
  pricePerDayCents: number;
  /** Caução bloqueada no cartão e devolvida após a devolução do item. */
  depositCents: number;
  rating: number;
  reviewCount: number;
  owner: Owner;
  level?: ItemLevel;
  highlight?: string;
  description: string;
  includes: string[];
  instantBook: boolean;
  insuranceIncluded: boolean;
  delivery: boolean;
  photoCount: number;
  /** Cores do degradê usado enquanto não há foto real. */
  placeholder: [string, string];
  /** Períodos já reservados por outras pessoas. */
  bookedRanges: DateRange[];
  reviews: Review[];
};

export type PickupMethod = 'retirada' | 'entrega';

/** Etapas de uma reserva (desvios: cancelada e em disputa). */
export type BookingStatus =
  | 'solicitada'
  | 'aceita'
  | 'paga'
  | 'retirada'
  | 'devolvida'
  | 'concluida'
  | 'cancelada'
  | 'em_disputa';

export type Quote = {
  days: number;
  subtotalCents: number;
  deliveryCents: number;
  totalCents: number;
  depositCents: number;
};

export type Booking = {
  id: string;
  itemId: string;
  range: DateRange;
  pickup: PickupMethod;
  message?: string;
  status: BookingStatus;
  quote: Quote;
  createdAt: string;
};
