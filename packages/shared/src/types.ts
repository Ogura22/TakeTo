// Tipos de domínio compartilhados entre o app e o futuro site/painel.

export type CategoryId = 'surf' | 'bike' | 'sup' | 'ski' | 'skate' | 'camping';

export type Category = {
  id: CategoryId;
  label: string;
  /** Título da lista de resultados, ex.: "Pranchas de surf". */
  listTitle: string;
  emoji: string;
};

export type Owner = {
  id: string;
  firstName: string;
  verified: boolean;
};

export type ItemLevel = 'iniciante' | 'intermediario' | 'avancado';

export type Item = {
  id: string;
  categoryId: CategoryId;
  title: string;
  /** Bairro ou praia onde o dono entrega/retira. */
  neighborhood: string;
  distanceKm: number;
  /** Preço por dia em centavos, já com as taxas da plataforma. */
  pricePerDayCents: number;
  rating: number;
  reviewCount: number;
  owner: Owner;
  level?: ItemLevel;
  highlight?: string;
  instantBook: boolean;
  insuranceIncluded: boolean;
  delivery: boolean;
  photoCount: number;
  /** Cores do degradê usado enquanto não há foto real. */
  placeholder: [string, string];
};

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

export type DateRange = { start: string; end: string };
