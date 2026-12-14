const PILLARS = [
  {
    index: "01",
    title: "Cobranza y seguimiento",
    before: "Alguien persigue recibos y mensajes a mano.",
    after:
      "Los agentes de IA preparan la cobranza y el seguimiento. Tú apruebas lo que sale al cliente.",
  },
  {
    index: "02",
    title: "Emisión de pólizas",
    before: "La emisión se queda repartida en correos y archivos.",
    after:
      "El trámite queda ordenado y lo que falta queda señalado, sin volver a armar el expediente.",
  },
  {
    index: "03",
    title: "Conciliación de comisiones",
    before: "Cruzas porcentajes a mano contra el estado de cuenta.",
    after:
      "La comisión esperada y la pagada, sin IVA, quedan comparadas. Lo que no cuadra llega como excepción.",
  },
  {
    index: "04",
    title: "Renovaciones",
    before: "Lo que vence se nota cuando ya es tarde para llamar.",
    after:
      "Ves las renovaciones próximas y el equipo llama con el contexto ya armado.",
  },
];

export function Pillars() {
  return (
    <section id="que-resuelve" className="scroll-mt-24 bg-ice">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-cobalt">Qué resuelve</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Del trabajo manual al centro de mando
          </h2>
          <p className="mt-4 text-base leading-7 text-muted sm:text-[17px]">
            Cobranza, emisión, conciliación, renovaciones y seguimiento. Los
            agentes de IA se quedan con el trabajo operativo para que tu equipo
            venda y atienda.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-7"
            >
              <p className="font-mono text-xs font-medium text-cobalt">{pillar.index}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
                {pillar.title}
              </h3>
              <p className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm leading-6 text-muted">
                <span className="font-semibold text-ink-soft">Hoy. </span>
                {pillar.before}
              </p>
              <p className="mt-4 text-[15px] leading-7 text-ink-soft">
                <span className="font-semibold text-ink">Con Orquesta. </span>
                {pillar.after}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
