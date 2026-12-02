const PILLARS = [
  {
    index: "01",
    title: "Conciliación de portales sin trabajo manual",
    before: "Entras a cada portal y cruzas póliza por póliza contra el CRM.",
    after:
      "Cruza tus portales de aseguradoras contra tu CRM para detectar pólizas faltantes o diferencias de porcentaje.",
  },
  {
    index: "02",
    title: "Comisiones completas y auditadas",
    before: "Una póliza en $0 puede quedarse así meses, y la comisión nunca aparece.",
    after:
      "Deja de perder visibilidad sobre pólizas en $0 o comisiones mal capturadas.",
  },
  {
    index: "03",
    title: "Cobranza y renovaciones al día",
    before: "Lo vencido se nota cuando el cliente ya no contesta.",
    after:
      "Visibilidad real de lo vencido, lo que vence en 30 días y las renovaciones próximas.",
  },
  {
    index: "04",
    title: "Tablero ejecutivo listo en segundos",
    before: "Para saber cómo va el despacho, alguien arma un Excel el domingo.",
    after:
      "KPIs claros de cartera, cobranza y retención para dirigir el despacho con datos reales.",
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
            Diez portales, un CRM y una hoja de cálculo. Orquesta cruza la
            cartera para que el despacho se dirija con los números ya cuadrados.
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
