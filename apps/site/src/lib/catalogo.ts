import { CITIES, ITEMS, currencyOf, formatPrice, getItem, type CategoryId, type Currency, type Item } from "@taketo/shared";
import { dict, type Locale } from "./i18n";

// Números da landing tirados dos dados reais do app, para nunca prometer o que não existe.
// Cada idioma mostra os preços na moeda do seu público: reais em português, dólares em inglês.

const FOTO: Record<CategoryId, string> = {
  bike: "/fotos/bike-acao.jpg",
  ski: "/fotos/ski-acao.jpg",
  sup: "/fotos/sup-acao.jpg",
  skate: "/fotos/skate-acao.jpg",
  surf: "/fotos/i3-1.jpg",
  camping: "/fotos/i8-1.jpg",
};

const COR: Record<CategoryId, string> = {
  bike: "#84cc16",
  ski: "#94a3b8",
  sup: "#ffd43b",
  skate: "#a78bfa",
  surf: "#38bdf8",
  camping: "#ff6b57",
};

const ORDEM: CategoryId[] = ["bike", "ski", "sup", "skate", "surf", "camping"];

const MOEDA: Record<Locale, Currency> = { pt: "BRL", en: "USD" };

/** Item mostrado na agenda de exemplo do topo, um de cada moeda. */
const ITEM_DA_AGENDA: Record<Locale, string> = { pt: "i22", en: "i31" };

function preco(cents: number, currency: Currency, locale: Locale) {
  return formatPrice(cents, currency, dict[locale].priceLocale);
}

/** Menor diária da lista, de preferência na moeda do idioma; sem itens nela, na outra moeda. */
function menorDiaria(itens: Item[], locale: Locale): string | null {
  const naMoeda = itens.filter((i) => currencyOf(i) === MOEDA[locale]);
  const base = naMoeda.length ? naMoeda : itens;
  if (!base.length) return null;
  const menor = base.reduce((a, b) => (b.pricePerDayCents < a.pricePerDayCents ? b : a));
  return preco(menor.pricePerDayCents, currencyOf(menor), locale);
}

export function catalogo(locale: Locale) {
  const t = dict[locale];
  const itemAgenda = getItem(ITEM_DA_AGENDA[locale])!;
  return {
    categorias: ORDEM.map((id) => {
      const itens = ITEMS.filter((i) => i.categoryId === id);
      return { id, nome: t.categorias.nomes[id], foto: FOTO[id], cor: COR[id], aPartirDe: menorDiaria(itens, locale) };
    }),
    totalItens: ITEMS.length,
    cidades: CITIES.map((c) => c.short),
    menorDiaria: menorDiaria(ITEMS, locale)!,
    precoAgenda: preco(itemAgenda.pricePerDayCents, currencyOf(itemAgenda), locale),
  };
}
