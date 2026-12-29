import Image from "next/image";
import { ArrowRight, BadgeDollarSign, CreditCard, Plus, ShieldCheck, UserCheck } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { categorias, cidades, menorDiaria, totalItens } from "@/lib/catalogo";
import { appLinks } from "@/lib/links";

const passos = [
  {
    titulo: "Encontre perto de você",
    texto: "Filtre por categoria, preço e datas. O mapa mostra onde cada item está, sem expor o endereço do dono.",
  },
  {
    titulo: "Reserve as datas",
    texto: "Escolha os dias no calendário, retirada ou entrega, e pague no app. A caução só é cobrada se algo der errado.",
  },
  {
    titulo: "Retire e aproveite",
    texto: "Combine a retirada pelo chat, use, devolva e avalie. O dono recebe assim que a devolução é confirmada.",
  },
];

const recursos = [
  { icon: ShieldCheck, titulo: "Seguro incluso", texto: "Itens com selo têm cobertura contra dano e furto durante o aluguel." },
  { icon: CreditCard, titulo: "Caução protegida", texto: "Valor reservado no cartão de quem aluga e liberado depois da devolução." },
  { icon: UserCheck, titulo: "Você aprova", texto: "Veja perfil e avaliações antes de aceitar. Ou ligue a reserva imediata." },
  { icon: BadgeDollarSign, titulo: "Receba pelo app", texto: "O valor cai na sua conta depois da devolução, sem cobrar ninguém." },
];

// Agenda de exemplo: mostra o produto em vez de uma ilustração.
const agenda: [string, "livre" | "sua reserva" | "reservado"][] = [
  ["SEX 01", "livre"],
  ["SÁB 02", "sua reserva"],
  ["DOM 03", "sua reserva"],
  ["SEG 04", "reservado"],
];

const esportes = ["Surf", "Stand up paddle", "Bike", "Skate", "Snowboard", "Camping"];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="border-b">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1fr_1.12fr] lg:pt-20 lg:pb-20">
            <div>
              <Eyebrow>Aluguel entre pessoas · Equipamento esportivo</Eyebrow>
              <h1 className="mt-6 text-[52px] leading-[0.96] font-bold tracking-[-0.03em] text-balance sm:text-7xl lg:text-[74px]">
                Alugue a prancha.
                <br />
                <span className="grifo">Pegue a</span> <span className="text-brand">onda.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                O TakeTo conecta quem quer surfar, remar, pedalar ou acampar a quem tem o equipamento parado, perto de
                você. Reserva, pagamento e caução no mesmo app.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={appLinks.explorar}>
                  Quero alugar <ArrowRight className="size-[18px]" />
                </ButtonLink>
                <ButtonLink href={appLinks.anunciar} variant="outline">
                  <Plus className="size-[18px]" /> Tenho equipamento
                </ButtonLink>
              </div>
              <dl className="mt-10 flex border-t pt-4">
                {[
                  [String(cidades.length), "cidades"],
                  [String(categorias.length), "esportes"],
                  [menorDiaria, "diária a partir de"],
                ].map(([valor, rotulo]) => (
                  <div key={rotulo} className="mr-7 border-r pr-7 last:mr-0 last:border-r-0 last:pr-0">
                    <dd className="text-[26px] font-bold tracking-tight">{valor}</dd>
                    <dt className="text-sm text-muted-foreground">{rotulo}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative h-[360px] sm:h-[480px]">
              <div className="absolute inset-0 overflow-hidden rounded-lg border sm:left-9">
                <Image
                  src="/fotos/hero.jpg"
                  alt="Pranchas de surf coloridas empilhadas num ponto de aluguel na praia"
                  fill
                  preload
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-5 -right-2 grid size-[104px] rotate-10 place-items-center rounded-full border border-ink/10 bg-sun text-center text-[12px] leading-tight font-bold sm:-right-5 sm:size-[118px] sm:text-[13px]">
                <span>
                  a partir de
                  <span className="block text-[26px] font-extrabold tracking-[-0.03em] sm:text-3xl">{menorDiaria}</span>
                  por dia
                </span>
              </div>
              <div
                aria-hidden
                className="absolute top-10 left-0 hidden w-[280px] rounded-md border bg-white font-mono text-xs shadow-[0_18px_40px_-18px_rgb(15_23_42/0.35)] sm:block"
              >
                <div className="flex justify-between border-b px-3.5 py-2.5 text-muted-foreground">
                  <span>LONGBOARD 9&apos;0&quot;</span>
                  <span>R$ 60/DIA</span>
                </div>
                {agenda.map(([dia, st]) => (
                  <div key={dia} className="flex items-center gap-3.5 border-b px-3.5 py-2 last:border-b-0">
                    <span className="w-12 text-muted-foreground">{dia}</span>
                    <span
                      className={
                        st === "sua reserva"
                          ? "flex-1 bg-brand px-2 py-1 font-semibold text-white"
                          : st === "reservado"
                            ? "flex-1 bg-muted px-2 py-1 text-muted-foreground line-through"
                            : "flex-1 border border-dashed border-[#c6cbd0] px-2 py-1"
                      }
                    >
                      {st}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Faixa de esportes */}
        <div aria-hidden className="overflow-hidden bg-ink py-4 text-white">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((copia) => (
              <div key={copia} className="flex shrink-0">
                {[...esportes, ...esportes].map((e, i) => (
                  <span key={i} className="flex items-center text-2xl font-extrabold tracking-wide uppercase">
                    <span className="px-4">{e}</span>
                    <span className="px-1 text-brand-bright">✺</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Dois públicos */}
        <section className="border-b">
          <div className="mx-auto grid max-w-6xl md:grid-cols-2 md:px-6">
            <div className="relative overflow-hidden border-b p-8 sm:p-12 md:border-x md:border-b-0">
              <Image
                src="/fotos/sup-acao.jpg"
                alt=""
                width={120}
                height={120}
                className="absolute top-10 right-8 hidden size-[120px] rotate-5 rounded-lg border-[3px] border-white object-cover shadow-[0_12px_30px_-12px_rgb(15_23_42/0.45)] lg:block"
              />
              <Eyebrow square={false}>01 · Quem aluga</Eyebrow>
              <h2 className="mt-4 max-w-[340px] text-[32px] leading-[1.05] font-bold tracking-[-0.025em]">
                Para quem quer praticar
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Viajou sem a prancha, quer testar o SUP antes de comprar ou precisa de uma barraca no feriado: alugue por
                dia, de alguém perto, sem loja nem fila.
              </p>
              <ButtonLink href={appLinks.explorar} variant="outline" className="mt-7">
                Explorar equipamentos <ArrowRight className="size-[18px]" />
              </ButtonLink>
            </div>
            <div id="anunciar" className="relative scroll-mt-16 overflow-hidden bg-ink p-8 text-white sm:p-12">
              <Image
                src="/fotos/i4-1.jpg"
                alt=""
                width={120}
                height={120}
                className="absolute top-10 right-8 hidden size-[120px] -rotate-5 rounded-lg border-[3px] border-white object-cover shadow-[0_12px_30px_-12px_rgb(0_0_0/0.6)] lg:block"
              />
              <Eyebrow light square={false}>
                02 · Quem anuncia
              </Eyebrow>
              <h2 className="mt-4 max-w-[340px] text-[32px] leading-[1.05] font-bold tracking-[-0.025em]">
                Seu equipamento parado pode render
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                Anuncie em poucos minutos, escolha as datas e quem aluga. A prancha que só sai no verão passa a se pagar o
                ano todo.
              </p>
              <ButtonLink href={appLinks.anunciar} variant="brand" className="mt-7">
                Anunciar meu equipamento <ArrowRight className="size-[18px]" />
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section id="como-funciona" className="scroll-mt-16 border-b">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <Eyebrow>Como funciona</Eyebrow>
            <h2 className="mt-3.5 text-4xl font-bold tracking-[-0.025em] sm:text-[42px]">Três passos até a água</h2>
            <ol className="mt-11 grid border-t border-l bg-white md:grid-cols-3">
              {passos.map((p, i) => (
                <li key={p.titulo} className="border-r border-b p-6 sm:p-7">
                  <span className="text-[44px] leading-none font-extrabold tracking-[-0.04em] text-brand">0{i + 1}</span>
                  <h3 className="mt-8 font-bold">{p.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Categorias */}
        <section id="categorias" className="scroll-mt-16 border-b bg-tint">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>Categorias</Eyebrow>
                <h2 className="mt-3.5 text-4xl font-bold tracking-[-0.025em] sm:text-[42px]">Do surf ao camping</h2>
              </div>
              <p className="font-mono text-sm text-muted-foreground">
                {totalItens} equipamentos · {cidades.join(" · ")}
              </p>
            </div>
            <ul className="mt-11 grid border-t border-l bg-white sm:grid-cols-2 lg:grid-cols-3">
              {categorias.map((c) => (
                <li key={c.id} className="border-r border-b">
                  <a href={appLinks.explorar} className="group block">
                    <div className="relative h-[220px] overflow-hidden">
                      <Image
                        src={c.foto}
                        alt={c.nome}
                        fill
                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      {c.aPartirDe && (
                        <span className="absolute top-3.5 left-3.5 rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold">
                          desde {c.aPartirDe}/dia
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between border-t px-5 py-4">
                      <span className="flex items-center gap-2.5 font-bold">
                        <span className="size-2.5 rounded-full" style={{ background: c.cor }} />
                        {c.nome}
                      </span>
                      <ArrowRight className="size-5 transition group-hover:translate-x-1" />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Para quem anuncia */}
        <section className="border-b">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <h2 className="max-w-xl text-4xl font-bold tracking-[-0.025em] text-balance sm:text-[42px]">
              Anunciar é seguro e dá pouco trabalho
            </h2>
            <div className="mt-11 grid border-t border-l bg-white sm:grid-cols-2 lg:grid-cols-4">
              {recursos.map((r) => (
                <div key={r.titulo} className="border-r border-b p-6 sm:p-7">
                  <r.icon className="size-5 text-brand" />
                  <h3 className="mt-8 font-bold">{r.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="bg-brand text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-5xl font-bold tracking-[-0.03em] sm:text-7xl">Bora pra água?</h2>
              <p className="mt-3.5 text-lg text-white/85">Crie sua conta grátis e alugue ou anuncie no mesmo app.</p>
            </div>
            <div className="flex gap-3">
              <ButtonLink href={appLinks.explorar} className="shadow-[3px_3px_0_var(--color-sun)] hover:shadow-[2px_2px_0_var(--color-sun)]">
                Criar conta
              </ButtonLink>
              <ButtonLink href={appLinks.reservas} variant="ghost-light">
                Já tenho conta
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
