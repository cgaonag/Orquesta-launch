const FAQ = [
  {
    q: "¿Tengo que darles mis contraseñas?",
    a: "No para empezar. El acceso anticipado arranca con lo que ya tienes: pólizas, estados de cuenta, PDFs o Excel. Conectar un portal es opcional: lo autorizas tú y puedes revocar ese acceso. No necesitas entregarnos tus contraseñas para quedar en la lista.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Precio de fundador para los primeros 20 despachos. El monto se define en el acceso anticipado. Hoy no hay un precio publicado.",
  },
  {
    q: "¿Qué hace Orquesta exactamente?",
    a: "Es el centro de mando del despacho. Agentes de IA hacen el trabajo operativo: cobranza, emisión de pólizas, conciliación de comisiones, renovaciones y seguimiento a clientes. Las excepciones y las acciones sensibles las apruebas tú. Tu equipo se dedica a vender y a atender.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Solo usamos los datos del formulario para contactarte sobre Orquesta. No los vendemos. El detalle está en el aviso de privacidad, marcado como borrador hasta la revisión final.",
  },
];

export function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-24 border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-cobalt">Preguntas</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Antes de pedir acceso
          </h2>
        </div>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {FAQ.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="cursor-pointer list-none text-lg font-semibold tracking-tight text-ink [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.q}
                  <span className="mt-1 font-mono text-sm font-medium text-cobalt group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
