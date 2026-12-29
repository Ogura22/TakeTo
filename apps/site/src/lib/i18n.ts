import type { CategoryId } from "@taketo/shared";

// Textos da landing em inglês (padrão, em /) e português (em /pt).
// O app ainda é só em português: os botões das duas versões levam para ele.

export type Locale = "pt" | "en";

export const LOCALES: Locale[] = ["pt", "en"];

/** Caminho de cada página em cada idioma, para o botão de troca de idioma. */
export const PATHS = {
  home: { pt: "/pt", en: "/" },
  creditos: { pt: "/pt/creditos", en: "/credits" },
} satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof PATHS;

type Agenda = "livre" | "sua" | "reservado";

export const dict = {
  pt: {
    htmlLang: "pt-BR",
    priceLocale: "pt-BR",
    switchTo: { label: "EN", aria: "Read this page in English" },
    nav: [
      { href: "#como-funciona", label: "Como funciona" },
      { href: "#categorias", label: "Categorias" },
      { href: "#anunciar", label: "Para quem anuncia" },
    ],
    entrar: "Entrar",
    abrirApp: "Abrir o app",
    abrirAppCurto: "Abrir app",
    homeAria: "TakeTo, página inicial",
    hero: {
      eyebrow: "Aluguel entre pessoas · Equipamento esportivo",
      linha1: "Alugue o equipamento.",
      grifo: "Escolha a",
      destaque: "aventura.",
      lead: "O TakeTo conecta quem quer pedalar, esquiar, surfar, remar ou acampar a quem tem o equipamento parado, perto de você. Reserva, pagamento e caução no mesmo app.",
      alugar: "Quero alugar",
      anunciar: "Tenho equipamento",
      stats: { cidades: "cidades", esportes: "esportes", diaria: "diária a partir de" },
      sticker: ["a partir de", "por dia"],
      fotos: {
        principal: "Snowboarder no ar com montanhas nevadas ao fundo",
        sup: "Pessoa remando de pé numa onda de mar azul",
        bike: "Ciclista com mountain bike no alto de uma montanha",
      },
      ticket: { titulo: "MOUNTAIN BIKE", porDia: "/DIA" },
      agenda: [
        ["SEX 01", "livre"],
        ["SÁB 02", "sua"],
        ["DOM 03", "sua"],
        ["SEG 04", "reservado"],
      ] as [string, Agenda][],
      agendaLabel: { livre: "livre", sua: "sua reserva", reservado: "reservado" } as Record<Agenda, string>,
    },
    lojas: {
      apple: ["Baixe na", "App Store"],
      google: ["Disponível no", "Google Play"],
      nota: "Em breve nas lojas · já funciona no navegador",
      title: "Em breve",
    },
    esportes: ["Bike", "Ski", "Snowboard", "Stand up paddle", "Skate", "Surf", "Camping"],
    publicos: {
      aluga: {
        eyebrow: "01 · Quem aluga",
        titulo: "Para quem quer praticar",
        texto:
          "Viajou sem a bike, quer testar o snowboard antes de comprar ou precisa de uma barraca no feriado: alugue por dia, de alguém perto, sem loja nem fila.",
        cta: "Explorar equipamentos",
      },
      anuncia: {
        eyebrow: "02 · Quem anuncia",
        titulo: "Seu equipamento parado pode render",
        texto:
          "Anuncie em poucos minutos, escolha as datas e quem aluga. O ski que só sai nas férias passa a se pagar o ano todo.",
        cta: "Anunciar meu equipamento",
      },
    },
    comoFunciona: {
      eyebrow: "Como funciona",
      titulo: "Três passos até a aventura",
      passos: [
        {
          titulo: "Encontre perto de você",
          texto: "Filtre por esporte, preço e datas. O mapa mostra onde cada item está, sem expor o endereço do dono.",
        },
        {
          titulo: "Reserve as datas",
          texto: "Escolha os dias no calendário, retirada ou entrega, e pague no app. A caução só é cobrada se algo der errado.",
        },
        {
          titulo: "Retire e aproveite",
          texto: "Combine a retirada pelo chat, use, devolva e avalie. O dono recebe assim que a devolução é confirmada.",
        },
      ],
    },
    categorias: {
      eyebrow: "Categorias",
      titulo: (n: number) => `${n} esportes, um app só`,
      equipamentos: (n: number) => `${n} equipamentos`,
      desde: (preco: string) => `desde ${preco}/dia`,
      nomes: {
        bike: "Bike",
        ski: "Ski e snowboard",
        sup: "Stand up paddle",
        skate: "Skate",
        surf: "Surf",
        camping: "Camping",
      } as Record<CategoryId, string>,
    },
    recursos: {
      titulo: "Anunciar é seguro e dá pouco trabalho",
      itens: [
        { titulo: "Seguro incluso", texto: "Itens com selo têm cobertura contra dano e furto durante o aluguel." },
        { titulo: "Caução protegida", texto: "Valor reservado no cartão de quem aluga e liberado depois da devolução." },
        { titulo: "Você aprova", texto: "Veja perfil e avaliações antes de aceitar. Ou ligue a reserva imediata." },
        { titulo: "Receba pelo app", texto: "O valor cai na sua conta depois da devolução, sem cobrar ninguém." },
      ],
    },
    cta: {
      titulo: "Bora pro rolê?",
      texto: "Crie sua conta grátis e alugue ou anuncie no mesmo app.",
      criar: "Criar conta",
      entrar: "Já tenho conta",
    },
    rodape: { slogan: "Equipamento esportivo de quem mora perto.", creditos: "Créditos das fotos" },
    creditosPagina: {
      titulo: "Créditos das fotos",
      texto:
        "As fotos deste site são de bancos de imagens livres e ilustram os tipos de equipamento. Obrigado aos autores.",
      colunas: ["Onde", "Foto", "Autor", "Licença"],
    },
  },
  en: {
    htmlLang: "en",
    priceLocale: "en-US",
    switchTo: { label: "PT", aria: "Ver esta página em português" },
    nav: [
      { href: "#como-funciona", label: "How it works" },
      { href: "#categorias", label: "Categories" },
      { href: "#anunciar", label: "For owners" },
    ],
    entrar: "Log in",
    abrirApp: "Open the app",
    abrirAppCurto: "Open app",
    homeAria: "TakeTo, home page",
    hero: {
      eyebrow: "Peer-to-peer rentals · Sports gear",
      linha1: "Rent the gear.",
      grifo: "Pick your",
      destaque: "adventure.",
      lead: "TakeTo connects people who want to ride, ski, surf, paddle or camp with neighbors whose gear is sitting idle. Booking, payment and deposit in one app.",
      alugar: "Rent gear",
      anunciar: "List my gear",
      stats: { cidades: "cities", esportes: "sports", diaria: "per day, from" },
      sticker: ["from", "a day"],
      fotos: {
        principal: "Snowboarder in the air with snowy mountains behind",
        sup: "Person stand up paddling on a blue ocean wave",
        bike: "Mountain biker on top of a mountain",
      },
      ticket: { titulo: "MOUNTAIN BIKE", porDia: "/DAY" },
      agenda: [
        ["FRI 01", "livre"],
        ["SAT 02", "sua"],
        ["SUN 03", "sua"],
        ["MON 04", "reservado"],
      ] as [string, Agenda][],
      agendaLabel: { livre: "free", sua: "your booking", reservado: "booked" } as Record<Agenda, string>,
    },
    lojas: {
      apple: ["Download on the", "App Store"],
      google: ["Get it on", "Google Play"],
      nota: "Coming soon to the stores · works in your browser today",
      title: "Coming soon",
    },
    esportes: ["Bike", "Ski", "Snowboard", "Stand up paddle", "Skate", "Surf", "Camping"],
    publicos: {
      aluga: {
        eyebrow: "01 · Renters",
        titulo: "For people who want to play",
        texto:
          "Traveling without your bike, want to try snowboarding before you buy, or need a tent for the long weekend? Rent by the day from someone nearby. No shop, no line.",
        cta: "Browse gear",
      },
      anuncia: {
        eyebrow: "02 · Owners",
        titulo: "Your idle gear can earn",
        texto:
          "List it in minutes, choose the dates and who rents. The skis that only come out on vacation start paying for themselves all year.",
        cta: "List my gear",
      },
    },
    comoFunciona: {
      eyebrow: "How it works",
      titulo: "Three steps to your next adventure",
      passos: [
        {
          titulo: "Find gear nearby",
          texto: "Filter by sport, price and dates. The map shows where each item is without exposing the owner's address.",
        },
        {
          titulo: "Book your dates",
          texto: "Pick the days, pickup or delivery, and pay in the app. The deposit is only charged if something goes wrong.",
        },
        {
          titulo: "Pick up and go",
          texto: "Arrange pickup in the chat, use it, return it and leave a review. The owner gets paid once the return is confirmed.",
        },
      ],
    },
    categorias: {
      eyebrow: "Categories",
      titulo: (n: number) => `${n} sports, one app`,
      equipamentos: (n: number) => `${n} listings`,
      desde: (preco: string) => `from ${preco}/day`,
      nomes: {
        bike: "Bikes",
        ski: "Ski & snowboard",
        sup: "Stand up paddle",
        skate: "Skate",
        surf: "Surf",
        camping: "Camping",
      } as Record<CategoryId, string>,
    },
    recursos: {
      titulo: "Listing is safe and takes little work",
      itens: [
        { titulo: "Insurance included", texto: "Items with the badge are covered against damage and theft during the rental." },
        { titulo: "Protected deposit", texto: "Held on the renter's card and released after the return." },
        { titulo: "You approve", texto: "Check profiles and reviews before accepting. Or turn on instant booking." },
        { titulo: "Get paid in the app", texto: "The money lands in your account after the return. No chasing anyone." },
      ],
    },
    cta: {
      titulo: "Ready to ride?",
      texto: "Create a free account and rent or list in the same app.",
      criar: "Create account",
      entrar: "I have an account",
    },
    rodape: { slogan: "Sports gear from people nearby.", creditos: "Photo credits" },
    creditosPagina: {
      titulo: "Photo credits",
      texto: "The photos on this site come from free image libraries and illustrate the kinds of gear. Thanks to the authors.",
      colunas: ["Where", "Photo", "Author", "License"],
    },
  },
} as const;

export type Dict = (typeof dict)[Locale];
