const STEPS = [
  {
    index: "01",
    title: "Conectas tu cartera y operación",
    body: "Nos compartes el acceso a tus portales y a la forma en que hoy llevas el despacho: el CRM, la cobranza y las renovaciones. Tú sigues vendiendo.",
  },
  {
    index: "02",
    title: "Orquesta audita, concilia y mantiene tus datos al día",
    body: "Cruzamos pólizas, porcentajes de comisión y vigencias. Lo que falta, lo que está en $0 y lo que no cuadra queda señalado.",
  },
  {
    index: "03",
    title: "Recibes alertas claras y decides sin perseguir archivos",
    body: "Ves lo vencido, lo que vence en 30 días y las renovaciones que sí merecen una llamada. Tú decides; el trabajo manual ya está hecho.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-cobalt">Cómo funciona</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Tres pasos. Sin perseguir archivos.
          </h2>
        </div>

        <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-line md:block"
            aria-hidden="true"
          />
          {STEPS.map((step) => (
            <li key={step.index} className="relative">
              <div className="flex size-12 items-center justify-center rounded-full border border-line bg-white font-mono text-sm font-medium text-cobalt">
                {step.index}
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
