import { dict, type Locale } from "@/lib/i18n";
import { appLinks } from "@/lib/links";

// Os apps ainda não estão nas lojas: os botões levam à versão web enquanto isso.

function AppleLogo() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
      <path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2-1.1 2.8-2.3.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-.9-2.5-3.6zM14.2 5.6c.6-.8 1.1-1.8 1-2.9-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.7-1.3z" />
    </svg>
  );
}

function GooglePlayLogo() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4">
      <path fill="#34A853" d="M3.6 2.3 13.3 12l-9.7 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z" />
      <path fill="#FBBC04" d="m16.6 15.3-3.3-3.3 3.3-3.3 3.8 2.2c1 .6 1 1.6 0 2.2z" />
      <path fill="#EA4335" d="M13.3 12 3.6 21.7c.4.2.9.2 1.4-.1l11.6-6.3z" />
      <path fill="#4285F4" d="M16.6 8.7 5 2.4c-.5-.3-1-.3-1.4-.1L13.3 12z" />
    </svg>
  );
}

function Badge({ logo, linhas, title }: { logo: React.ReactNode; linhas: readonly [string, string]; title: string }) {
  return (
    <a
      href={appLinks.explorar}
      title={title}
      className="inline-flex h-11 items-center gap-2.5 rounded-md bg-black px-3.5 text-white transition hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {logo}
      <span className="text-left leading-none">
        <small className="block text-[9.5px] opacity-75">{linhas[0]}</small>
        <span className="text-[15px] font-semibold tracking-tight">{linhas[1]}</span>
      </span>
    </a>
  );
}

export function StoreBadges({ locale, light = false, nota = true }: { locale: Locale; light?: boolean; nota?: boolean }) {
  const t = dict[locale].lojas;
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge logo={<AppleLogo />} linhas={t.apple} title={t.title} />
      <Badge logo={<GooglePlayLogo />} linhas={t.google} title={t.title} />
      {nota && (
        <span className={`ml-1 font-mono text-xs ${light ? "text-white/75" : "text-muted-foreground"}`}>{t.nota}</span>
      )}
    </div>
  );
}
