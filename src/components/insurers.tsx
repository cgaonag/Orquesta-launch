const PORTALS = ["Chubb", "AXA", "GNP", "Qualitas", "HDI", "Banorte", "MetLife", "MAPFRE"];

export function Insurers() {
  return (
    <section aria-label="Aseguradoras" className="border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <p className="text-center text-sm font-medium text-muted">
          Los portales que hoy abres uno por uno
        </p>
        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {PORTALS.map((name) => (
            <li key={name} className="text-sm font-semibold tracking-tight text-ink">
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center text-sm text-muted">
          y el CRM de tu despacho, como Miurabox.
        </p>
      </div>
    </section>
  );
}
