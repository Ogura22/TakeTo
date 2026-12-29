import Link from "next/link";
import { appLinks } from "@/lib/links";
import { ButtonLink, Logo } from "./ui";

const NAV = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#categorias", label: "Categorias" },
  { href: "/#anunciar", label: "Para quem anuncia" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="TakeTo, página inicial">
          <Logo />
        </Link>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <ButtonLink href={appLinks.reservas} variant="ghost" size="sm" className="hidden sm:inline-flex">
            Entrar
          </ButtonLink>
          <ButtonLink href={appLinks.explorar} size="sm" className="shadow-none hover:translate-0 hover:shadow-none">
            Abrir o app
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
