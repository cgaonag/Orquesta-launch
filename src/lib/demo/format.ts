import type { Fuente, NivelAutonomia } from "@/lib/demo/types";

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

const entero = new Intl.NumberFormat("es-MX");

const fechaUtc = new Intl.DateTimeFormat("es-MX", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const diaMx = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "short",
  timeZone: "America/Mexico_City",
});

const horaMx = new Intl.DateTimeFormat("es-MX", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "America/Mexico_City",
});

export function formatMxn(value: number): string {
  return mxn.format(value);
}

export function formatEntero(value: number): string {
  return entero.format(value);
}

/** Fecha de calendario (YYYY-MM-DD), sin corrimiento de zona. */
export function formatFecha(isoDate: string): string {
  const [year, month, day] = isoDate.slice(0, 10).split("-").map(Number);
  return fechaUtc.format(new Date(Date.UTC(year, month - 1, day)));
}

export function formatRango(inicio: string, fin: string): string {
  return `${formatFecha(inicio)} – ${formatFecha(fin)}`;
}

/** Marca de tiempo en hora de la Ciudad de México. */
export function formatMarca(iso: string): string {
  const date = new Date(iso);
  return `${diaMx.format(date)} · ${horaMx.format(date)}`;
}

export function formatPct(value: number): string {
  return `${new Intl.NumberFormat("es-MX", { maximumFractionDigits: 1 }).format(value)}%`;
}

export const FUENTE_LABEL: Record<Fuente, string> = {
  portal: "Portal",
  pdf: "PDF",
  "agente-ia": "Agente IA",
  humano: "Humano",
};

export const NIVEL_LABEL: Record<NivelAutonomia, string> = {
  automatico: "Automático",
  "requiere-aprobacion": "Requiere aprobación",
  prohibido: "Prohibido",
};
