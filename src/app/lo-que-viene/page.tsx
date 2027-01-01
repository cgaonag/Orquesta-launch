import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { VisionPixel } from "@/components/vision-pixel";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { Button } from "@/components/ui/button";
import { CTA_LABEL, OFFER_LINE, OG_IMAGE, TRUST_LINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lo que viene — Orquesta",
  description:
    "Orquesta está construyendo un CRM para que lo operen agentes de IA y lo dirijan personas. En desarrollo.",
  alternates: { canonical: "/lo-que-viene" },
  openGraph: {
    title: "Lo que viene — Orquesta",
    description:
      "Un CRM hecho para agentes de IA, dirigido por personas. En desarrollo. El demo ya se puede probar con datos ficticios.",
    locale: "es_MX",
    type: "website",
    url: "/lo-que-viene",
    images: [OG_IMAGE],
  },
};

const MODULOS = [
  {
    titulo: "Clientes",
    texto: "Quién es, cómo contactarlo y qué tiene pendiente.",
  },
  {
    titulo: "Pólizas y endosos",
    texto: "La póliza vigente y cada cambio que la modifica.",
  },
  {
    titulo: "Recibos y cobranza",
    texto: "Qué se cobra, qué ya se pagó y a quién hay que recordarle.",
  },
  {
    titulo: "Comisiones",
    texto: "Lo esperado, lo pagado y lo que falta reclamar.",
  },
  {
    titulo: "Trámites y folios",
    texto: "Renovaciones, altas, bajas y siniestros, con su seguimiento.",
  },
  {
    titulo: "Cotizaciones",
    texto: "Las opciones para el cliente, hasta la que acepta.",
  },
  {
    titulo: "Tablero de dirección",
    texto: "Cómo va la cartera, sin armar el reporte a mano.",
  },
];

const APROBACIONES = [
  {
    titulo: "Los agentes hacen el trabajo manual",
    texto:
      "Cobranza, seguimiento, conciliación y armado de trámites. El trabajo repetitivo deja de recaer en el equipo.",
  },
  {
    titulo: "Lo sensible espera tu aprobación",
    texto:
      "Un mensaje fuera de plantilla, un cambio importante o emitir una póliza llegan a una persona antes de salir.",
  },
  {
    titulo: "El equipo se queda con lo que importa",
    texto:
      "Supervisan excepciones, venden y atienden clientes. El CRM guarda el registro; las personas dirigen.",
  },
];

const FASES = [
  {
    titulo: "Ahora",
    puntos: [
      "El demo muestra el centro de mando, las excepciones y las aprobaciones, con datos ficticios.",
      "Estamos armando el registro de clientes, pólizas, recibos y trámites.",
      "Los agentes se especializan conforme crece la demanda de cada despacho.",
    ],
  },
  {
    titulo: "Siguiente",
    puntos: [
      "Cobranza y renovaciones, con el pago verificado.",
      "Conciliación de comisiones y el reclamo listo para aprobar.",
      "Trámites con responsable y tablero de dirección.",
    ],
  },
  {
    titulo: "Después",
    puntos: [
      "Cotizar y pasar de la opción aceptada a la póliza.",
      "Un espacio para el cliente y otro para el subagente.",
      "Más trabajo de la cartera operado por agentes, con las personas al mando.",
    ],
  },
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
            <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/15 px-3 py-1 text-sm font-semibold text-[#92400E]">
                <span className="size-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                En desarrollo
              </p>
              <h1 className="mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
                Un CRM que operan agentes de IA y dirigen personas
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft sm:text-lg">
                Los agentes hacen el trabajo manual repetitivo. Tu equipo supervisa las
                excepciones, aprueba lo sensible, vende y atiende a los clientes.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <span className="size-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                {TRUST_LINE}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                Esto todavía se está construyendo. Hoy puedes ver un primer recorte en el{" "}
                <Link href="/demo" className="font-semibold text-cobalt hover:underline">
                  demo
                </Link>
                , con datos ficticios.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link href="/demo">Probar el demo</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/#acceso-anticipado">{CTA_LABEL}</Link>
                </Button>
              </div>
            </div>
          </header>

          <section id="modulos" className="scroll-mt-24">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">El CRM · en desarrollo</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-ink">
                Lo que va a vivir en el CRM
              </h2>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {MODULOS.map((modulo) => (
                  <article key={modulo.titulo} className="rounded-2xl border border-line p-6">
                    <h3 className="text-lg font-semibold text-ink">{modulo.titulo}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{modulo.texto}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="aprobaciones" className="scroll-mt-24 border-t border-line bg-ice">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">Cómo trabajan · en desarrollo</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-ink">
                Los agentes operan. Las personas aprueban.
              </h2>
              <ol className="mt-10 grid gap-4 md:grid-cols-3">
                {APROBACIONES.map((item, index) => (
                  <li key={item.titulo} className="rounded-2xl border border-line bg-white p-6">
                    <p className="font-mono text-xs font-medium text-cobalt">0{index + 1}</p>
                    <h3 className="mt-3 text-lg font-semibold text-ink">{item.titulo}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{item.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="fases" className="scroll-mt-24 border-t border-line">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-cobalt">Camino · en desarrollo</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-ink">
                Ahora, siguiente y después
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                Sin fechas. El orden es el del producto.
              </p>
              <ol className="mt-10 grid gap-4 lg:grid-cols-3">
                {FASES.map((fase) => (
                  <li key={fase.titulo} className="rounded-2xl border border-line p-6">
                    <h3 className="text-xl font-semibold text-ink">{fase.titulo}</h3>
                    <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                      {fase.puntos.map((punto) => (
                        <li key={punto}>{punto}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="border-t border-line bg-ink text-white">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <p className="text-sm font-semibold text-[#FBBF24]">En desarrollo</p>
              <h2 className="mt-3 max-w-xl text-balance text-3xl font-semibold tracking-[-0.03em]">
                Míralo en el demo o pide acceso anticipado
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#CBD5E1]">{OFFER_LINE}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link href="/demo">Probar el demo</Link>
                </Button>
                <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                  <Link href="/#acceso-anticipado">{CTA_LABEL}</Link>
                </Button>
              </div>
              <p className="mt-6 text-sm leading-6 text-[#CBD5E1]">
                ¿Prefieres escribirnos?{" "}
                <WhatsAppLink className="font-semibold text-white hover:underline">
                  Escríbenos por WhatsApp
                </WhatsAppLink>
                .
              </p>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
