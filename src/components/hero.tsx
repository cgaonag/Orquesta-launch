import { CommandCenter } from "@/components/command-center";
import { WaitlistForm } from "@/components/waitlist-form";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:pt-20">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt">
            <span className="size-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            Acceso anticipado · México y LATAM
          </p>
          <h1 className="mt-4 max-w-xl text-balance text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.35rem] lg:leading-[1.04]">
            Tú vendes.
            <span className="mt-1 block">Orquesta opera tu cartera.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg font-medium leading-snug tracking-tight text-ink-soft sm:text-xl">
            El centro de mando de tu despacho de seguros.
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-[17px]">
            Orquesta conecta los portales de tus aseguradoras con la operación del
            despacho, para que las comisiones, la cobranza y las renovaciones se
            mantengan al día. Sin entrar a cada portal a revisar a mano y sin
            volver a capturar lo mismo en el CRM.
          </p>
          <div className="mt-8 max-w-xl">
            <WaitlistForm variant="inline" />
          </div>
        </div>
        <CommandCenter />
      </div>
    </section>
  );
}
