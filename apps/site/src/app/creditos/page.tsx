import type { Metadata } from "next";
import { Creditos } from "@/components/creditos";

export const metadata: Metadata = {
  title: "Créditos das fotos",
  alternates: { languages: { "pt-BR": "/creditos", en: "/en/credits" } },
};

export default function Page() {
  return <Creditos locale="pt" />;
}
