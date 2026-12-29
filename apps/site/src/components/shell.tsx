import type { ReactNode } from "react";
import { dict, type Locale, type PageKey } from "@/lib/i18n";
import { Footer } from "./footer";
import { Header } from "./header";

/** Moldura das páginas. O lang no contêiner diz a leitores de tela e tradutores em que idioma está o conteúdo. */
export function Shell({ locale, page, children }: { locale: Locale; page: PageKey; children: ReactNode }) {
  return (
    <div lang={dict[locale].htmlLang}>
      <Header locale={locale} page={page} />
      {children}
      <Footer locale={locale} />
    </div>
  );
}
