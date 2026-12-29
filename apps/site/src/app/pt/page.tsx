import type { Metadata } from "next";
import { Home } from "@/components/home";

const title = "TakeTo — alugue equipamento esportivo de quem mora perto";
const description =
  "Bike, ski, snowboard, SUP, skate e barraca por dia, de quem tem o equipamento parado perto de você. Reserva, pagamento e caução no mesmo app.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/pt", languages: { en: "/", "pt-BR": "/pt" } },
  openGraph: { title, description, locale: "pt_BR", images: ["/fotos/hero-snow.jpg"], type: "website" },
};

export default function Page() {
  return <Home locale="pt" />;
}
