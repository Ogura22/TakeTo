import type { Metadata } from "next";
import { Home } from "@/components/home";

// Inglês é o idioma padrão do site; o português fica em /pt.
export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { en: "/", "pt-BR": "/pt" } },
};

export default function Page() {
  return <Home locale="en" />;
}
