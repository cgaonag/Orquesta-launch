const STEPS = [
  {
    index: "01",
    title: "Empiezas con lo que ya tienes",
    body: "Pólizas, estados de cuenta, PDFs o Excel. Conectar un portal es opcional: lo autorizas tú y puedes revocar ese acceso. No hace falta para el primer paso.",
  },
  {
    index: "02",
    title: "Los agentes hacen el trabajo operativo",
    body: "Cobranza, emisión, conciliación de comisiones, renovaciones y seguimiento. Tu equipo se queda con la venta y la atención al cliente.",
  },
  {
    index: "03",
    title: "Tú revisas y decides",
    body: "Las excepciones y las acciones sensibles llegan a tu aprobación. El trabajo manual de perseguir archivos ya quedó hecho.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-cobalt">Cómo funciona</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Tres pasos, sin trabajo manual.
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
