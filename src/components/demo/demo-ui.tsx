import type { ReactNode } from "react";

import { FUENTE_LABEL } from "@/lib/demo/format";
import type { Fuente } from "@/lib/demo/types";
import { cn } from "@/lib/utils";

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1220]";

export const cardClass = "min-w-0 rounded-2xl border border-white/10 bg-[#121A2F]";

export const btnPrimary = cn(
  "inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#3B82F6] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/40",
  focusRing,
);

export const btnGhost = cn(
  "inline-flex h-10 w-full items-center justify-center rounded-lg border border-white/15 px-3 text-sm font-semibold text-[#E2E8F0] transition-colors hover:bg-white/5",
  focusRing,
);

export const btnText = cn(
  "text-sm font-semibold text-[#93C5FD] underline-offset-2 hover:underline",
  focusRing,
  "rounded-sm",
);

const FUENTE_CLASS: Record<Fuente, string> = {
  portal: "bg-[#3B82F6] text-white",
  pdf: "bg-[#F59E0B] text-[#111827]",
  "agente-ia": "bg-[#3B82F6] text-white",
  humano: "bg-[#F59E0B] text-[#111827]",
};

export function FuenteBadge({ fuente }: { fuente: Fuente }) {
  return (
    <span className={cn("inline-flex shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold", FUENTE_CLASS[fuente])}>
      {FUENTE_LABEL[fuente]}
    </span>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn(cardClass, "p-4 sm:p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-semibold tracking-tight text-white">{title}</h2>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function EstadoPolizaBadge({ estado }: { estado: "vigente" | "por-vencer" | "vencida" }) {
  const styles = {
    vigente: "bg-emerald-400/15 text-emerald-300",
    "por-vencer": "bg-[#F59E0B]/15 text-[#FBBF24]",
    vencida: "bg-red-400/15 text-red-300",
  } as const;
  const labels = {
    vigente: "Vigente",
    "por-vencer": "Por vencer",
    vencida: "Vencida",
  } as const;
  return (
    <span className={cn("inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", styles[estado])}>
      {labels[estado]}
    </span>
  );
}
