import Link from "next/link";

import { DemoPreview } from "@/components/demo-preview";
import { Button } from "@/components/ui/button";
import { CTA_LABEL } from "@/lib/site";

export function ProductDemo() {
  return (
    <section id="en-accion" className="scroll-mt-24 border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-cobalt">El producto</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Mira Orquesta en acción
          </h2>
          <p className="mt-4 text-base leading-7 text-muted sm:text-[17px]">
            Abre el centro de mando con datos ficticios de un despacho: las excepciones
            que un agente de IA no pudo cerrar, las aprobaciones de un clic y la póliza
            con sus recibos, la comisión sin IVA y la procedencia de cada dato.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild>
              <Link href="/demo">Probar el demo</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="#acceso-anticipado">{CTA_LABEL}</a>
            </Button>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            El demo no pide cuenta. La lista de espera sigue siendo el acceso con la cartera de tu despacho.
          </p>
        </div>

        <Link
          href="/demo"
          aria-label="Probar el demo de Orquesta"
          className="block min-w-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-4"
        >
          <div aria-hidden="true" className="pointer-events-none">
            <DemoPreview />
          </div>
        </Link>
      </div>
    </section>
  );
}
