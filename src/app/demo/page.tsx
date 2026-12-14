import type { Metadata } from "next";

import { DemoApp } from "@/components/demo/demo-app";
import { OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demo — Orquesta",
  description:
    "Prueba el centro de mando de Orquesta con datos ficticios: excepciones, aprobaciones y la vista 360° de una póliza.",
  alternates: { canonical: "/demo" },
  openGraph: {
    title: "Demo — Orquesta",
    description: "Centro de mando de ejemplo para despachos de seguros. Datos ficticios, sin cuenta.",
    locale: "es_MX",
    type: "website",
    url: "/demo",
    images: [OG_IMAGE],
  },
};

export default function DemoPage() {
  return <DemoApp />;
}
