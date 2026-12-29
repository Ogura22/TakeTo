import type { Metadata } from "next";
import { Creditos } from "@/components/creditos";

export const metadata: Metadata = {
  title: "Créditos das fotos",
  alternates: { languages: { en: "/credits", "pt-BR": "/pt/creditos" } },
};

export default function Page() {
  return <Creditos locale="pt" />;
}
