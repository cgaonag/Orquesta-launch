import { useState } from "react";

import { ACCIONES, AGENTES } from "@/lib/demo/data";
import { formatMarca, NIVEL_LABEL } from "@/lib/demo/format";
import { estadoAgente, nombreAgente, type EstadoAgenteUi } from "@/lib/demo/selectors";
import type { AgentProposal, AgentRun, NivelAutonomia } from "@/lib/demo/types";
import { cardClass, focusRing } from "@/components/demo/demo-ui";
import { cn } from "@/lib/utils";

const NIVELES: NivelAutonomia[] = ["automatico", "requiere-aprobacion", "prohibido"];

const ESTADO_AGENTE: Record<EstadoAgenteUi, { label: string; className: string; dot: string }> = {
  activo: { label: "Activo", className: "text-emerald-300", dot: "bg-emerald-400" },
  "esperando-aprobacion": { label: "Esperando aprobación", className: "text-[#FBBF24]", dot: "bg-[#F59E0B]" },
  ejecutando: { label: "Ejecutando", className: "text-[#93C5FD]", dot: "bg-[#3B82F6]" },
};

export function AgentsView({
  propuestas,
  autonomia,
  runs,
  freshRunId,
  onAutonomy,
}: {
  propuestas: AgentProposal[];
  autonomia: Record<string, NivelAutonomia>;
  runs: AgentRun[];
  freshRunId: string | null;
  onAutonomy: (accionId: string, nivel: NivelAutonomia) => void;
}) {
  const [filtro, setFiltro] = useState("todos");
  const visibles = runs.filter((run) => filtro === "todos" || run.agenteId === filtro);
  const ultimo = runs[0];

  return (
    <div className="space-y-5">
      <header>
        <h1 tabIndex={-1} className="text-2xl font-semibold tracking-tight text-white outline-none sm:text-3xl">
          Agentes IA
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#94A3B8]">
          Leen portales y estados de cuenta. Las acciones sensibles esperan tu aprobación. El control de abajo se queda en esta visita.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={cn(cardClass, "p-4 sm:p-5")}>
          <h2 className="text-base font-semibold text-white">Agentes</h2>
          <ul className="mt-2 divide-y divide-white/10">
            {AGENTES.map((agente) => {
              const estado = estadoAgente(agente.id, propuestas);
              const meta = ESTADO_AGENTE[estado];
              return (
                <li key={agente.id} className="py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <p className="text-sm font-semibold text-white">{agente.nombre}</p>
                    <p className={cn("flex items-center gap-1.5 text-xs font-semibold", meta.className)}>
                      <span
                        className={cn("size-1.5 rounded-full", meta.dot, estado === "ejecutando" && "motion-safe:animate-pulse")}
                        aria-hidden="true"
                      />
                      {meta.label}
                    </p>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-[#94A3B8]">{agente.descripcion}</p>
                </li>
              );
            })}
          </ul>
          {ultimo ? (
            <p className={cn("mt-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm leading-6 text-[#E2E8F0]", ultimo.id === freshRunId && "rise")}>
              <span className="font-semibold text-[#93C5FD]">{nombreAgente(ultimo.agenteId)}. </span>
              {ultimo.resumen}
            </p>
          ) : null}
        </section>

        <section className={cn(cardClass, "p-4 sm:p-5 lg:row-span-2")}>
          <h2 className="text-base font-semibold text-white">Autonomía por acción</h2>
          <p className="mt-1 text-xs leading-5 text-[#94A3B8]">
            Si pasas una acción a Automático, las propuestas pendientes de ese tipo se ejecutan en el demo.
          </p>
          <ul className="mt-4 space-y-4">
            {ACCIONES.map((accion) => {
              const actual = autonomia[accion.id] ?? accion.nivelInicial;
              return (
                <li key={accion.id}>
                  <p className="text-sm font-semibold text-white">{accion.etiqueta}</p>
                  <p className="mt-0.5 text-xs leading-5 text-[#94A3B8]">{accion.descripcion}</p>
                  <div role="radiogroup" aria-label={accion.etiqueta} className="mt-2 grid min-w-0 grid-cols-3 gap-1 rounded-xl bg-black/25 p-1">
                    {NIVELES.map((nivel) => {
                      const selected = actual === nivel;
                      return (
                        <button
                          key={nivel}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => onAutonomy(accion.id, nivel)}
                          className={cn(
                            "min-w-0 rounded-lg px-1 py-2 text-center text-[11px] font-semibold leading-tight sm:text-xs",
                            focusRing,
                            selected ? nivelActivo(nivel) : "text-[#94A3B8] hover:text-white",
                          )}
                        >
                          {NIVEL_LABEL[nivel]}
                        </button>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={cn(cardClass, "p-4 sm:p-5")}>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-white">Bitácora</h2>
            <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" aria-hidden="true" />
              En vivo
            </p>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            <Filtro id="todos" label="Todos" current={filtro} onSelect={setFiltro} />
            {AGENTES.map((agente) => (
              <Filtro key={agente.id} id={agente.id} label={agente.nombre.split(" ")[0]} current={filtro} onSelect={setFiltro} />
            ))}
            <Filtro id="humano" label="Tú" current={filtro} onSelect={setFiltro} />
          </div>
          <ul className="mt-2 max-h-[28rem] divide-y divide-white/10 overflow-y-auto">
            {visibles.length === 0 ? (
              <li className="py-4 text-sm text-[#94A3B8]">Sin movimientos de este agente todavía.</li>
            ) : (
              visibles.map((run) => (
                <li key={run.id} className={cn("py-3", run.id === freshRunId && "rise")}>
                  <p className="text-xs text-[#94A3B8]">
                    {formatMarca(run.timestamp)} · {nombreAgente(run.agenteId)}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#E2E8F0]">{run.resumen}</p>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}

function nivelActivo(nivel: NivelAutonomia): string {
  if (nivel === "prohibido") return "bg-[#F59E0B] text-[#111827]";
  return "bg-[#3B82F6] text-white";
}

function Filtro({
  id,
  label,
  current,
  onSelect,
}: {
  id: string;
  label: string;
  current: string;
  onSelect: (id: string) => void;
}) {
  const selected = current === id;
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(id)}
      className={cn(
        "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
        focusRing,
        selected ? "bg-white text-[#111827]" : "bg-white/5 text-[#CBD5E1] hover:bg-white/10",
      )}
    >
      {label}
    </button>
  );
}
