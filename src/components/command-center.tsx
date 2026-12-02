"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type Estado =
  | "al-dia"
  | "vencida"
  | "por-vencer"
  | "comision-cero"
  | "diferencia"
  | "falta-crm";

type Policy = {
  id: string;
  poliza: string;
  asegurado: string;
  aseguradora: string;
  ramo: string;
  estado: Estado;
  prima: number;
  nota: string;
};

type View = "resumen" | "cobranza" | "renovaciones" | "conciliacion";

const POLICIES: Policy[] = [
  {
    id: "qlt",
    poliza: "QLT-882104",
    asegurado: "Transportes del Bajío, S.A.",
    aseguradora: "Qualitas",
    ramo: "Autos flotilla",
    estado: "vencida",
    prima: 186400,
    nota: "Recibo vencido hace 18 días. En Qualitas sigue vigente y en Miurabox aparece al corriente.",
  },
  {
    id: "chb",
    poliza: "CHB-109442",
    asegurado: "Lucía Fernández Ríos",
    aseguradora: "Chubb",
    ramo: "Gastos médicos",
    estado: "comision-cero",
    prima: 61900,
    nota: "La póliza está emitida en Chubb. En el CRM la comisión quedó en $0.",
  },
  {
    id: "hdi",
    poliza: "HDI-773320",
    asegurado: "Inmobiliaria Loma Sur",
    aseguradora: "HDI",
    ramo: "Daños",
    estado: "diferencia",
    prima: 96200,
    nota: "El portal de HDI marca 12% de comisión. En el CRM quedó capturado 15%.",
  },
  {
    id: "axa",
    poliza: "AXA-220187",
    asegurado: "Jorge Iván Castillo",
    aseguradora: "AXA",
    ramo: "Vida",
    estado: "por-vencer",
    prima: 28150,
    nota: "Renueva el 14 de diciembre. La prima del año pasado fue de $26,400.",
  },
  {
    id: "map",
    poliza: "MAP-551902",
    asegurado: "Comercializadora del Norte",
    aseguradora: "MAPFRE",
    ramo: "Daños",
    estado: "falta-crm",
    prima: 74300,
    nota: "Existe en el portal de MAPFRE y no aparece en el CRM del despacho.",
  },
  {
    id: "bnt",
    poliza: "BNT-667215",
    asegurado: "Familia Ortega",
    aseguradora: "Banorte",
    ramo: "Autos",
    estado: "por-vencer",
    prima: 12480,
    nota: "Vence en 9 días. No hay tarea de renovación abierta.",
  },
  {
    id: "gnp",
    poliza: "GNP-458291",
    asegurado: "María Elena Ríos",
    aseguradora: "GNP",
    ramo: "Gastos médicos",
    estado: "al-dia",
    prima: 42800,
    nota: "Vigente. Comisión del 15% capturada y cuadrada contra el portal.",
  },
  {
    id: "met",
    poliza: "MET-334810",
    asegurado: "Andrés Solís",
    aseguradora: "MetLife",
    ramo: "Vida",
    estado: "vencida",
    prima: 18640,
    nota: "Recibo de noviembre vencido. El asegurado sigue localizable por WhatsApp.",
  },
];

const STATUS: Record<Estado, { label: string; className: string }> = {
  "al-dia": { label: "Al día", className: "bg-success/10 text-[#047857]" },
  vencida: { label: "Vencida", className: "bg-danger/10 text-danger" },
  "por-vencer": { label: "Por vencer", className: "bg-[#D97706]/10 text-[#92400E]" },
  "comision-cero": { label: "Comisión en $0", className: "bg-cobalt/10 text-cobalt" },
  diferencia: { label: "Diferencia de %", className: "bg-cobalt/10 text-cobalt" },
  "falta-crm": { label: "Falta en CRM", className: "bg-ink/5 text-ink" },
};

const VIEWS: { id: View; label: string }[] = [
  { id: "resumen", label: "Resumen" },
  { id: "cobranza", label: "Cobranza" },
  { id: "renovaciones", label: "Renovaciones" },
  { id: "conciliacion", label: "Conciliación" },
];

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

function matches(policy: Policy, view: View) {
  if (view === "cobranza") return policy.estado === "vencida";
  if (view === "renovaciones") return policy.estado === "por-vencer";
  if (view === "conciliacion") {
    return (
      policy.estado === "comision-cero" ||
      policy.estado === "diferencia" ||
      policy.estado === "falta-crm"
    );
  }
  return policy.estado !== "al-dia";
}

const LIST_TITLE: Record<View, string> = {
  resumen: "Lo que pide una decisión",
  cobranza: "Recibos vencidos",
  renovaciones: "Vencen en los próximos 30 días",
  conciliacion: "Diferencias contra el CRM",
};

export function CommandCenter() {
  const [view, setView] = useState<View>("resumen");
  const [openId, setOpenId] = useState<string | null>("qlt");
  const matched = POLICIES.filter((policy) => matches(policy, view));
  const visible = view === "resumen" ? matched.slice(0, 4) : matched;

  function selectView(next: View) {
    setView(next);
    const nextMatched = POLICIES.filter((policy) => matches(policy, next));
    const nextVisible = next === "resumen" ? nextMatched.slice(0, 4) : nextMatched;
    setOpenId(nextVisible[0]?.id ?? null);
  }

  return (
    <div className="relative min-w-0">
      <div
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),transparent_68%)]"
        aria-hidden="true"
      />
      <section
        aria-label="Vista previa del centro de mando con datos de ejemplo"
        className="min-w-0 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_70px_-36px_rgba(17,24,39,0.55)]"
      >
        <header className="flex items-start justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="flex gap-1.5" aria-hidden="true">
                <i className="size-2.5 rounded-full bg-[#E5E7EB]" />
                <i className="size-2.5 rounded-full bg-[#E5E7EB]" />
                <i className="size-2.5 rounded-full bg-[#E5E7EB]" />
              </span>
              <p className="text-sm font-semibold leading-5 text-ink">Promotoría Alameda</p>
            </div>
            <p className="mt-1 font-mono text-[11px] text-muted sm:text-xs">
              Retención 91.4% · conciliación hace 12 min
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-ice px-2.5 py-1 text-[11px] font-semibold text-ink">
            <span className="size-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
            Datos de ejemplo
          </span>
        </header>

        <div className="grid grid-cols-2 gap-2 p-3 sm:p-4" role="group" aria-label="Indicadores de ejemplo">
          <Kpi
            label="Cartera vigente"
            value="1,284"
            hint="Prima $48.6 MDP"
            active={view === "resumen"}
            onClick={() => selectView("resumen")}
          />
          <Kpi
            label="Cobranza vencida"
            value="$1.24 MDP"
            hint="86 recibos"
            active={view === "cobranza"}
            tone="danger"
            onClick={() => selectView("cobranza")}
          />
          <Kpi
            label="Vencen en 30 días"
            value="142"
            hint="63 renovaciones"
            active={view === "renovaciones"}
            tone="amber"
            onClick={() => selectView("renovaciones")}
          />
          <Kpi
            label="Por auditar"
            value="34"
            hint="$0 y diferencias"
            active={view === "conciliacion"}
            onClick={() => selectView("conciliacion")}
          />
        </div>

        <div className="flex flex-wrap gap-1 px-3 pb-1 sm:px-4" role="tablist" aria-label="Vistas del tablero">
          {VIEWS.map((item) => {
            const selected = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectView(item.id)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                  selected ? "bg-ink text-white" : "text-ink-soft hover:bg-ice",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="px-4 pb-1 pt-3 sm:px-5" key={view}>
          <p className="rise text-xs font-medium text-muted">
            {LIST_TITLE[view]}
            {view === "resumen" ? "" : ` · ${visible.length} ${visible.length === 1 ? "póliza" : "pólizas"}`}
          </p>
        </div>

        <ul className="rise divide-y divide-line">
          {visible.map((policy) => {
            const open = openId === policy.id;
            const status = STATUS[policy.estado];
            return (
              <li key={policy.id}>
                <button
                  type="button"
                  className="grid w-full gap-1 px-4 py-3 text-left hover:bg-ice/80 sm:grid-cols-[1fr_auto] sm:items-center sm:px-5"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : policy.id)}
                >
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-medium text-ink">{policy.poliza}</span>
                      <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", status.className)}>
                        {status.label}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-sm font-medium text-ink">
                      {policy.asegurado}
                    </span>
                    <span className="block text-xs text-muted">
                      {policy.aseguradora} · {policy.ramo}
                    </span>
                  </span>
                  <span className="font-mono text-sm font-medium text-ink sm:text-right">
                    {mxn.format(policy.prima)}
                  </span>
                </button>
                {open ? (
                  <p className="border-t border-dashed border-line bg-ice px-4 py-3 text-sm leading-6 text-ink-soft sm:px-5">
                    {policy.nota}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>

        <p className="border-t border-line px-4 py-2.5 text-[11px] leading-5 text-muted sm:px-5">
          Cifras ilustrativas de un despacho ficticio. No corresponden a un cliente.
        </p>
      </section>
    </div>
  );
}

function Kpi({
  label,
  value,
  hint,
  active,
  tone = "default",
  onClick,
}: {
  label: string;
  value: string;
  hint: string;
  active: boolean;
  tone?: "default" | "danger" | "amber";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-xl border px-3 py-2.5 text-left transition-colors",
        active ? "border-cobalt bg-cobalt/5" : "border-line hover:border-[#CBD5E1] hover:bg-ice",
      )}
    >
      <span className="block text-[11px] font-medium text-muted">{label}</span>
      <span
        className={cn(
          "mt-1 block font-mono text-lg font-medium tracking-tight",
          tone === "danger" && "text-danger",
          tone === "amber" && "text-[#92400E]",
          tone === "default" && "text-ink",
        )}
      >
        {value}
      </span>
      <span className="mt-0.5 block text-[11px] text-muted">{hint}</span>
    </button>
  );
}
