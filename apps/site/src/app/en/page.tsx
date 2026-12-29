import type { Metadata } from "next";
import { Home } from "@/components/home";

const title = "TakeTo — rent sports gear from people nearby";
const description =
  "Bikes, skis, snowboards, SUPs, skateboards and tents by the day, from neighbors whose gear is sitting idle. Booking, payment and deposit in one app.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en", languages: { "pt-BR": "/", en: "/en" } },
  openGraph: { title, description, locale: "en_US", images: ["/fotos/hero-snow.jpg"], type: "website" },
};

export default function Page() {
  return <Home locale="en" />;
}
