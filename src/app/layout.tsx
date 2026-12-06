import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

import { MetaPixel } from "@/components/meta-pixel";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "Orquesta — Tú vendes. Orquesta opera tu cartera.";
const description =
  "El centro de mando de tu despacho de seguros. Orquesta conecta los portales de tus aseguradoras con comisiones, cobranza y renovaciones.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4317"),
  title,
  description,
  applicationName: "Orquesta",
  openGraph: {
    title,
    description,
    locale: "es_MX",
    type: "website",
    siteName: "Orquesta",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} h-full scroll-smooth antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body className="min-h-full bg-white font-sans text-ink">
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
