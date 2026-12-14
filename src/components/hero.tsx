import { CommandCenter } from "@/components/command-center";
import { WaitlistForm } from "@/components/waitlist-form";
import { HERO_SUBTITLE, HERO_TITLE, OFFER_LINE, TRUST_LINE } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl items-start gap-6 px-5 pb-10 pt-4 sm:gap-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:pt-20">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt">
            <span className="size-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            Acceso anticipado · México
          </p>
          <h1 className="mt-2 max-w-xl text-balance text-[1.7rem] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:mt-4 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.05]">
            {HERO_TITLE}
          </h1>
          <HeroPreview />
          <p className="mt-2.5 max-w-xl text-sm leading-5 text-ink-soft sm:mt-5 sm:text-xl sm:leading-snug">
            {HERO_SUBTITLE}
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="size-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            {TRUST_LINE}
          </p>
          <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-[#92400E]">{OFFER_LINE}</p>
          <div className="mt-4 max-w-xl sm:mt-6">
            <WaitlistForm variant="inline" />
          </div>
        </div>
        <div className="hidden lg:block">
          <CommandCenter />
        </div>
      </div>
    </section>
  );
}

function HeroPreview() {
  const kpis = [
    ["Pólizas", "1,284"],
    ["Por cobrar", "$1.86 MDP"],
    ["Comisiones", "$146,300"],
    ["Renovaciones", "37"],
  ];

  return (
    <div className="mt-4 lg:hidden" aria-hidden="true">
      <div className="rounded-2xl border border-[#1F2937] bg-[#111827] p-3 text-white shadow-[0_16px_40px_-28px_rgba(17,24,39,0.8)]">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold">Centro de mando</p>
          <span className="rounded-full bg-[#F59E0B]/15 px-2 py-0.5 text-[10px] font-semibold text-[#FBBF24]">
            Datos de ejemplo
          </span>
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-1.5 [@media(max-height:700px)]:grid-cols-4 min-[400px]:grid-cols-4">
          {kpis.map(([label, value]) => (
            <div key={label} className="min-w-0 rounded-lg bg-white/5 px-1.5 py-1.5">
              <dt className="truncate text-[10px] text-[#94A3B8]">{label}</dt>
              <dd className="mt-0.5 truncate font-mono text-[11px] font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
