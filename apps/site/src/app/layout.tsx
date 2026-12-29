import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Na Vercel, a URL de produção vem do ambiente; localmente, o dev server.
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TakeTo — alugue equipamento esportivo de quem mora perto",
    template: "%s · TakeTo",
  },
  description:
    "Bike, ski, snowboard, SUP, skate e barraca por dia, de quem tem o equipamento parado perto de você. Reserva, pagamento e caução no mesmo app.",
  openGraph: {
    title: "TakeTo — alugue o equipamento, escolha a aventura",
    description: "Equipamento esportivo de quem mora perto, por dia.",
    images: ["/fotos/hero-snow.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-hidden font-sans">{children}</body>
    </html>
  );
}
