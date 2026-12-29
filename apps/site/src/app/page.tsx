import type { Metadata } from "next";
import { Home } from "@/components/home";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { "pt-BR": "/", en: "/en" } },
};

export default function Page() {
  return <Home locale="pt" />;
}
