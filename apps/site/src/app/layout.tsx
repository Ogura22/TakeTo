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
    default: "TakeTo — rent sports gear from people nearby",
    template: "%s · TakeTo",
  },
  description:
    "Bikes, skis, snowboards, SUPs, skateboards and tents by the day, from neighbors whose gear is sitting idle. Booking, payment and deposit in one app.",
  openGraph: {
    title: "TakeTo — rent the gear, pick your adventure",
    description: "Sports gear from people nearby, by the day.",
    images: ["/fotos/hero-snow.jpg"],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-hidden font-sans">{children}</body>
    </html>
  );
}
