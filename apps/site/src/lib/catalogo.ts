import { CATEGORIES, CITIES, ITEMS, formatPrice, type CategoryId } from "@taketo/shared";

// Números da landing tirados dos dados reais do app, para nunca prometer o que não existe.

const FOTO: Record<CategoryId, string> = {
  surf: "/fotos/i3-1.jpg",
  sup: "/fotos/sup-acao.jpg",
  bike: "/fotos/i10-1.jpg",
  skate: "/fotos/i13-1.jpg",
  ski: "/fotos/i15-1.jpg",
  camping: "/fotos/i8-1.jpg",
};

const COR: Record<CategoryId, string> = {
  surf: "#38bdf8",
  sup: "#ffd43b",
  bike: "#84cc16",
  skate: "#a78bfa",
  ski: "#94a3b8",
  camping: "#ff6b57",
};

const NOME: Partial<Record<CategoryId, string>> = {
  sup: "Stand up paddle",
  ski: "Ski e snowboard",
};

const ORDEM: CategoryId[] = ["surf", "sup", "bike", "skate", "ski", "camping"];

export const categorias = ORDEM.map((id) => {
  const cat = CATEGORIES.find((c) => c.id === id)!;
  const itens = ITEMS.filter((i) => i.categoryId === id);
  const menor = Math.min(...itens.map((i) => i.pricePerDayCents));
  return {
    id,
    nome: NOME[id] ?? cat.label,
    foto: FOTO[id],
    cor: COR[id],
    total: itens.length,
    aPartirDe: itens.length ? formatPrice(menor) : null,
  };
});

export const totalItens = ITEMS.length;
export const cidades = CITIES.map((c) => c.short);
export const menorDiaria = formatPrice(Math.min(...ITEMS.map((i) => i.pricePerDayCents)));
