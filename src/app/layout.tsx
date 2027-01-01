import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

import { ConsentBanner } from "@/components/consent-banner";
import { MetaPixel } from "@/components/meta-pixel";
import { WhatsAppFloat } from "@/components/whatsapp-link";
import { HERO_SUBTITLE, HERO_TITLE, OG_IMAGE, OFFER_SHORT, SITE_URL } from "@/lib/site";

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

const title = `Orquesta — ${HERO_TITLE}`;
const description = `${HERO_SUBTITLE} ${OFFER_SHORT}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Orquesta",
  openGraph: {
    title,
    description,
    locale: "es_MX",
    type: "website",
    siteName: "Orquesta",
    url: SITE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [OG_IMAGE.url],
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
        <WhatsAppFloat />
        <ConsentBanner />
        <MetaPixel />
      </body>
    </html>
  );
}
