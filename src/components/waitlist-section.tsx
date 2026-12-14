import { WaitlistForm } from "@/components/waitlist-form";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { OFFER_LINE } from "@/lib/site";

export function WaitlistSection() {
  return (
    <section id="acceso-anticipado" className="scroll-mt-24 border-t border-line bg-ice">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-cobalt">Acceso anticipado</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Pide tu acceso anticipado
          </h2>
          <p className="mt-4 text-base font-medium leading-7 text-[#92400E]">{OFFER_LINE}</p>
          <p className="mt-4 text-base leading-7 text-muted sm:text-[17px]">
            Estamos abriendo Orquesta con agentes de seguros y promotorías en
            México. Cuéntanos de tu despacho y te escribimos cuando haya lugar.
          </p>
          <ul className="mt-8 space-y-4 text-sm leading-6 text-ink-soft">
            <li className="flex gap-3">
              <Step n="1" />
              <span>Dejas tu correo y, si quieres, tu WhatsApp, qué CRM utilizas y el tamaño de cartera.</span>
            </li>
            <li className="flex gap-3">
              <Step n="2" />
              <span>Te escribimos una sola vez, cuando haya lugar para tu despacho.</span>
            </li>
            <li className="flex gap-3">
              <Step n="3" />
              <span>Empiezas con tus pólizas y estados de cuenta. Conectar un portal es opcional y lo autorizas tú.</span>
            </li>
          </ul>
          <p className="mt-8 text-sm leading-6 text-ink-soft">
            ¿Prefieres escribirnos?{" "}
            <WhatsAppLink className="font-semibold text-cobalt hover:underline">
              Escríbenos por WhatsApp
            </WhatsAppLink>
            .
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-line bg-white p-5 shadow-[0_20px_50px_-36px_rgba(17,24,39,0.45)] sm:p-7">
          <WaitlistForm variant="full" />
        </div>
      </div>
    </section>
  );
}

function Step({ n }: { n: string }) {
  return (
    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-cobalt/10 font-mono text-[11px] font-medium text-cobalt">
      {n}
    </span>
  );
}
