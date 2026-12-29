import Image from "next/image";
import { ArrowRight, BadgeDollarSign, CreditCard, Plus, ShieldCheck, UserCheck } from "lucide-react";
import { catalogo } from "@/lib/catalogo";
import { dict, type Locale } from "@/lib/i18n";
import { appLinks } from "@/lib/links";
import { Shell } from "./shell";
import { StoreBadges } from "./store-badges";
import { ButtonLink, Eyebrow } from "./ui";

const ICONES_RECURSOS = [ShieldCheck, CreditCard, UserCheck, BadgeDollarSign];

const sombra = "shadow-[0_12px_30px_-12px_rgb(15_23_42/0.45)]";

export function Home({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const { categorias, cidades, menorDiaria, precoAgenda, totalItens } = catalogo(locale);

  return (
    <Shell locale={locale} page="home">
      <main>
        {/* Hero */}
        <section className="border-b">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1fr_1.12fr] lg:pt-20 lg:pb-20">
            <div>
              <Eyebrow>{t.hero.eyebrow}</Eyebrow>
              <h1 className="mt-6 text-[46px] leading-[0.96] min-[400px]:text-[52px] font-bold tracking-[-0.03em] text-balance sm:text-7xl lg:text-[74px]">
                {t.hero.linha1}
                <br />
                <span className="grifo">{t.hero.grifo}</span> <span className="text-brand">{t.hero.destaque}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.hero.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={appLinks.explorar}>
                  {t.hero.alugar} <ArrowRight className="size-[18px]" />
                </ButtonLink>
                <ButtonLink href={appLinks.anunciar} variant="outline">
                  <Plus className="size-[18px]" /> {t.hero.anunciar}
                </ButtonLink>
              </div>
              <div className="mt-6">
                <StoreBadges locale={locale} />
              </div>
              <dl className="mt-10 flex border-t pt-4">
                {[
                  [String(cidades.length), t.hero.stats.cidades],
                  [String(categorias.length), t.hero.stats.esportes],
                  [menorDiaria, t.hero.stats.diaria],
                ].map(([valor, rotulo]) => (
                  <div key={rotulo} className="mr-7 border-r pr-7 last:mr-0 last:border-r-0 last:pr-0">
                    <dd className="text-[26px] font-bold tracking-tight">{valor}</dd>
                    <dt className="text-sm text-muted-foreground">{rotulo}</dt>
                  </div>
                ))}
              </dl>
            </div>

            {/* Mosaico: um esporte em cada foto */}
            <div className="relative h-[380px] sm:h-[480px]">
              <div className="absolute inset-0 grid grid-cols-[1.45fr_1fr] grid-rows-2 gap-2.5 sm:left-9">
                <div className="relative row-span-2 overflow-hidden rounded-lg border">
                  <Image
                    src="/fotos/hero-snow.jpg"
                    alt={t.hero.fotos.principal}
                    fill
                    preload
                    sizes="(min-width: 1024px) 320px, 60vw"
                    className="object-cover object-[62%_center]"
                  />
                </div>
                <div className="relative overflow-hidden rounded-lg border">
                  <Image
                    src="/fotos/sup-acao.jpg"
                    alt={t.hero.fotos.sup}
                    fill
                    sizes="(min-width: 1024px) 220px, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative overflow-hidden rounded-lg border">
                  <Image
                    src="/fotos/hero-mtb.jpg"
                    alt={t.hero.fotos.bike}
                    fill
                    sizes="(min-width: 1024px) 220px, 40vw"
                    className="object-cover object-[35%_center]"
                  />
                </div>
              </div>
              <div className="absolute -top-5 right-0 grid size-[104px] rotate-10 place-items-center rounded-full border border-ink/10 bg-sun text-center text-[12px] leading-tight font-bold sm:-right-5 sm:size-[118px] sm:text-[13px]">
                <span>
                  {t.hero.sticker[0]}
                  <span className="block text-[26px] font-extrabold tracking-[-0.03em] sm:text-3xl">{menorDiaria}</span>
                  {t.hero.sticker[1]}
                </span>
              </div>
              <div
                aria-hidden
                className="absolute -bottom-7 left-0 hidden w-[264px] rounded-md border bg-white font-mono text-xs shadow-[0_18px_40px_-18px_rgb(15_23_42/0.35)] sm:block"
              >
                <div className="flex justify-between border-b px-3.5 py-2.5 text-muted-foreground">
                  <span>{t.hero.ticket.titulo}</span>
                  <span>
                    {precoAgenda}
                    {t.hero.ticket.porDia}
                  </span>
                </div>
                {t.hero.agenda.map(([dia, st]) => (
                  <div key={dia} className="flex items-center gap-3.5 border-b px-3.5 py-2 last:border-b-0">
                    <span className="w-12 text-muted-foreground">{dia}</span>
                    <span
                      className={
                        st === "sua"
                          ? "flex-1 bg-brand px-2 py-1 font-semibold text-white"
                          : st === "reservado"
                            ? "flex-1 bg-muted px-2 py-1 text-muted-foreground line-through"
                            : "flex-1 border border-dashed border-[#c6cbd0] px-2 py-1"
                      }
                    >
                      {t.hero.agendaLabel[st]}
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
                {[...t.esportes, ...t.esportes].map((e, i) => (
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
                src="/fotos/skate-acao.jpg"
                alt=""
                width={120}
                height={120}
                className={`absolute top-10 right-8 hidden size-[120px] rotate-5 rounded-lg border-[3px] border-white object-cover lg:block ${sombra}`}
              />
              <Eyebrow square={false}>{t.publicos.aluga.eyebrow}</Eyebrow>
              <h2 className="mt-4 max-w-[340px] text-[32px] lg:max-w-[290px] leading-[1.05] font-bold tracking-[-0.025em]">
                {t.publicos.aluga.titulo}
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground lg:max-w-[300px]">{t.publicos.aluga.texto}</p>
              <ButtonLink href={appLinks.explorar} variant="outline" className="mt-7">
                {t.publicos.aluga.cta} <ArrowRight className="size-[18px]" />
              </ButtonLink>
            </div>
            <div id="anunciar" className="relative scroll-mt-16 overflow-hidden bg-ink p-8 text-white sm:p-12">
              <Image
                src="/fotos/i10-1.jpg"
                alt=""
                width={120}
                height={120}
                className="absolute top-10 right-8 hidden size-[120px] -rotate-5 rounded-lg border-[3px] border-white object-cover shadow-[0_12px_30px_-12px_rgb(0_0_0/0.6)] lg:block"
              />
              <Eyebrow light square={false}>
                {t.publicos.anuncia.eyebrow}
              </Eyebrow>
              <h2 className="mt-4 max-w-[340px] text-[32px] lg:max-w-[290px] leading-[1.05] font-bold tracking-[-0.025em]">
                {t.publicos.anuncia.titulo}
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70 lg:max-w-[300px]">{t.publicos.anuncia.texto}</p>
              <ButtonLink href={appLinks.anunciar} variant="brand" className="mt-7">
                {t.publicos.anuncia.cta} <ArrowRight className="size-[18px]" />
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section id="como-funciona" className="scroll-mt-16 border-b">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <Eyebrow>{t.comoFunciona.eyebrow}</Eyebrow>
            <h2 className="mt-3.5 text-4xl font-bold tracking-[-0.025em] sm:text-[42px]">{t.comoFunciona.titulo}</h2>
            <ol className="mt-11 grid border-t border-l bg-white md:grid-cols-3">
              {t.comoFunciona.passos.map((p, i) => (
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
                <Eyebrow>{t.categorias.eyebrow}</Eyebrow>
                <h2 className="mt-3.5 text-4xl font-bold tracking-[-0.025em] sm:text-[42px]">
                  {t.categorias.titulo(categorias.length)}
                </h2>
              </div>
              <p className="font-mono text-sm text-muted-foreground">
                {t.categorias.equipamentos(totalItens)} · {cidades.join(" · ")}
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
                          {t.categorias.desde(c.aPartirDe)}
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
              {t.recursos.titulo}
            </h2>
            <div className="mt-11 grid border-t border-l bg-white sm:grid-cols-2 lg:grid-cols-4">
              {t.recursos.itens.map((r, i) => {
                const Icone = ICONES_RECURSOS[i];
                return (
                  <div key={r.titulo} className="border-r border-b p-6 sm:p-7">
                    <Icone className="size-5 text-brand" />
                    <h3 className="mt-8 font-bold">{r.titulo}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.texto}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="bg-brand text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-5xl font-bold tracking-[-0.03em] sm:text-7xl">{t.cta.titulo}</h2>
              <p className="mt-3.5 text-lg text-white/85">{t.cta.texto}</p>
              <div className="mt-7">
                <StoreBadges locale={locale} light nota={false} />
              </div>
            </div>
            <div className="flex gap-3">
              <ButtonLink
                href={appLinks.explorar}
                className="shadow-[3px_3px_0_var(--color-sun)] hover:shadow-[2px_2px_0_var(--color-sun)]"
              >
                {t.cta.criar}
              </ButtonLink>
              <ButtonLink href={appLinks.reservas} variant="ghost-light">
                {t.cta.entrar}
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
