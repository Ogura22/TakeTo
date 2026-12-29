import Link from "next/link";
import { Globe } from "lucide-react";
import { PATHS, dict, type Locale, type PageKey } from "@/lib/i18n";
import { appLinks } from "@/lib/links";
import { ButtonLink, Logo } from "./ui";

export function Header({ locale, page }: { locale: Locale; page: PageKey }) {
  const t = dict[locale];
  const outro: Locale = locale === "pt" ? "en" : "pt";
  const home = PATHS.home[locale];
  return (
    <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href={home} aria-label={t.homeAria} className="shrink-0">
          <Logo />
        </Link>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {t.nav.map((n) => (
            <a key={n.href} href={`${home}${n.href}`} className="transition hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <Link
            href={PATHS[page][outro]}
            hrefLang={dict[outro].htmlLang}
            aria-label={t.switchTo.aria}
            title={t.switchTo.aria}
            className="inline-flex h-9 items-center gap-1.5 rounded-md px-2 font-mono text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-ink"
          >
            <Globe className="size-4" />
            {t.switchTo.label}
          </Link>
          <ButtonLink href={appLinks.reservas} variant="ghost" size="sm" className="hidden sm:inline-flex">
            {t.entrar}
          </ButtonLink>
          <ButtonLink href={appLinks.explorar} size="sm" className="shadow-none hover:translate-0 hover:shadow-none">
            <span className="sm:hidden">{t.abrirAppCurto}</span>
            <span className="hidden sm:inline">{t.abrirApp}</span>
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
