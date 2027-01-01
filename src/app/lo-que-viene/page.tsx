import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { VisionPixel } from "@/components/vision-pixel";
import { Button } from "@/components/ui/button";
import { CTA_LABEL, OFFER_LINE, OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lo que viene — Orquesta",
  description:
    "El CRM de Orquesta: los agentes de IA operan la cartera y las personas supervisan excepciones, aprobaciones y la relación con el cliente.",
  alternates: { canonical: "/lo-que-viene" },
  openGraph: {
    title: "Lo que viene — Orquesta",
    description: "Así será el CRM de Orquesta. En desarrollo. El demo muestra un primer recorte con datos ficticios.",
    locale: "es_MX",
    type: "website",
    url: "/lo-que-viene",
    images: [OG_IMAGE],
  },
};

const PIEZAS = [
  ["Clientes", "Una ficha por persona o empresa, con pólizas, trámites y contactos."],
  ["Pólizas y endosos", "Número original y normalizado. Si un endoso sustituye un recibo, no se trata como impago."],
  ["Recibos y cobranza", "El pago solo se confirma con evidencia. Canceladas y no renovadas salen de cobranza."],
  ["Comisiones", "Esperado y pagado se comparan sin IVA. Las claves ajenas no entran a reclamo."],
  ["Trámites", "Folio, renovación, siniestro o cotización, con responsable y fecha compromiso."],
  ["Aprobaciones", "Lo sensible espera un clic. Cada lectura y cada propuesta queda en bitácora."],
];

export default function LoQueVienePage() {
  return (
    <>
      <VisionPixel />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" className="bg-white">
        <article>
          <header className="border-b border-line bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
            <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/15 px-3 py-1 text-sm font-semibold text-[#92400E]">
                <span className="size-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                En desarrollo
              </p>
              <h1 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
                El CRM que Orquesta está construyendo
              </h1>
              <p className="mt-4 text-base leading-7 text-ink-soft sm:text-lg">
                Los agentes de IA operan la cartera. Las personas supervisan las excepciones, aprueban lo
                sensible y se quedan con la relación del cliente.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                El CRM es el registro. Todo se ve en la app. Hoy puedes ver un primer recorte en el{" "}
                <Link href="/demo" className="font-semibold text-cobalt hover:underline">
                  demo
                </Link>
                , con datos ficticios.
              </p>
            </div>
          </header>

          <section className="border-b border-line">
            <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">Qué va a vivir ahí</h2>
              <ul className="mt-6 space-y-4">
                {PIEZAS.map(([titulo, texto]) => (
                  <li key={titulo}>
                    <p className="font-semibold text-ink">{titulo}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="border-b border-line bg-ice">
            <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">Cómo se trabaja</h2>
              <ol className="mt-6 space-y-3 text-sm leading-6 text-ink-soft">
                <li>1. El agente lee y propone, con origen, confianza y evidencia.</li>
                <li>2. Lo permitido se escribe. Lo sensible espera tu aprobación.</li>
                <li>3. Un intento repetido no duplica el registro.</li>
                <li>4. El estado de la póliza bloquea lo que ya no se debe cobrar ni reclamar.</li>
              </ol>
            </div>
          </section>

          <section className="bg-ink text-white">
            <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">Verlo con tu cartera</h2>
              <p className="mt-3 text-base leading-7 text-[#CBD5E1]">{OFFER_LINE}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link href="/#acceso-anticipado">{CTA_LABEL}</Link>
                </Button>
                <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                  <Link href="/demo">Probar el demo</Link>
                </Button>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
