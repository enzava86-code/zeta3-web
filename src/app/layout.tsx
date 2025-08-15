import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Zeta3 - Consultoría IA y Automatización | Descubre Oportunidades Ocultas",
  description: "Transformo empresas revelando oportunidades de automatización que ni siquiera sabías que existían. Consultoría especializada en IA, GoHighLevel y optimización de procesos.",
  keywords: "consultoría IA Valencia, automatización empresas, GoHighLevel España, optimización procesos, transformación digital, consultora automatización",
  authors: [{ name: "Enric Zaragoza Valero" }],
  creator: "Enric Zaragoza Valero",
  openGraph: {
    title: "Zeta3 - Consultoría IA y Automatización",
    description: "Descubre oportunidades ocultas de automatización que transformarán tu negocio",
    url: "https://zeta3.es",
    siteName: "Zeta3",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeta3 - Consultoría IA y Automatización",
    description: "Descubre oportunidades ocultas de automatización que transformarán tu negocio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://zeta3.es" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2463eb" />
      </head>
      <body className={`${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
