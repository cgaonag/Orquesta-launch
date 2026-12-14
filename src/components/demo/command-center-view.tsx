import { CARTERA } from "@/lib/demo/data";
import { formatEntero, formatMarca, formatMxn } from "@/lib/demo/format";
import { nombreAgente } from "@/lib/demo/selectors";
import type { AgentProposal, Excepcion, NivelAutonomia } from "@/lib/demo/types";
import { btnGhost, btnPrimary, btnText, cardClass } from "@/components/demo/demo-ui";
import { cn } from "@/lib/utils";

type ExcepcionUi = Excepcion & { estado: "abierta" | "revisada" };

const TIPO: Record<Excepcion["tipo"], string> = {
  recibo: "Recibo",
  poliza: "Póliza",
  comision: "Comisión",
};

export function CommandCenterView({
  propuestas,
  excepciones,
  mostrarRevisadas,
  onToggleRevisadas,
  autonomia,
  renovaciones,
  gnpCorregida,
  onApprove,
  onReject,
  onReview,
  onOpenPoliza,
}: {
  propuestas: AgentProposal[];
  excepciones: ExcepcionUi[];
  mostrarRevisadas: boolean;
  onToggleRevisadas: () => void;
  autonomia: Record<string, NivelAutonomia>;
  renovaciones: number;
  gnpCorregida: boolean;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onReview: (id: string) => void;
  onOpenPoliza: (id: string) => void;
}) {
  const abiertas = excepciones.filter((item) => item.estado === "abierta");
  const revisadas = excepciones.filter((item) => item.estado === "revisada");
  const visibles = mostrarRevisadas ? excepciones : abiertas;
  const reclamoEnviado = propuestas.some((item) => item.id === "prop-axa" && item.estado === "ejecutada");
  const orden: Record<AgentProposal["estado"], number> = {
    pendiente: 0,
    aprobada: 1,
    ejecutada: 2,
    rechazada: 3,
  };
  const cola = [...propuestas].sort((a, b) => orden[a.estado] - orden[b.estado]);

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm text-[#94A3B8]">{CARTERA.despacho}</p>
        <h1 tabIndex={-1} className="mt-1 text-2xl font-semibold tracking-tight text-white outline-none sm:text-3xl">
          Centro de mando
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#94A3B8]">
          Corte ilustrativo al {CARTERA.corte}. Las excepciones son lo que los agentes no pudieron cerrar.
          Aprobar solo cambia esta demo.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Kpi label="Pólizas activas" value={formatEntero(CARTERA.polizasActivas)} hint="Cartera de ejemplo" />
        <Kpi
          label="Primas por cobrar"
          value={formatMxn(CARTERA.primasPorCobrar)}
          hint="Sin recibos sustituidos"
        />
        <Kpi
          label="Comisiones pendientes"
          value={formatMxn(CARTERA.comisionesPendientes)}
          hint={reclamoEnviado ? "Reclamo a AXA enviado · el monto sigue pendiente" : "Sin IVA, al corte"}
        />
        <Kpi
          label="Renovaciones próximas"
          value={formatEntero(renovaciones)}
          hint={gnpCorregida ? "1 menos: vigencia GNP corregida" : "Cierran en 30 días"}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)]">
        <section className={cn(cardClass, "p-4 sm:p-5")}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-base font-semibold text-white">
              Excepciones
              <span className="ml-2 font-mono text-sm font-medium text-[#94A3B8]">{abiertas.length}</span>
            </h2>
            {revisadas.length > 0 ? (
              <button type="button" className={btnText} onClick={onToggleRevisadas}>
                {mostrarRevisadas
                  ? "Ocultar revisadas"
                  : `Ver ${revisadas.length} ${revisadas.length === 1 ? "revisada" : "revisadas"}`}
              </button>
            ) : null}
          </div>
          {visibles.length === 0 ? (
            <p className="mt-4 text-sm leading-6 text-[#94A3B8]">
              Nada abierto. Los agentes no dejaron excepciones pendientes.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-white/10">
              {visibles.map((item) => (
                <li key={item.id} className="py-4 first:pt-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#94A3B8]">
                    {TIPO[item.tipo]}
                    {item.estado === "revisada" ? " · Revisada" : ""}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{item.titulo}</p>
                  <p className="mt-1 text-sm leading-6 text-[#CBD5E1]">{item.detalle}</p>
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    {nombreAgente(item.agenteId)} · {formatMarca(item.detectadaEn)}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <button type="button" className={btnText} onClick={() => onOpenPoliza(item.polizaId)}>
                      Ver póliza
                    </button>
                    {item.estado === "abierta" ? (
                      <button type="button" className={btnText} onClick={() => onReview(item.id)}>
                        Marcar revisada
                      </button>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={cn(cardClass, "p-4 sm:p-5")}>
          <h2 className="text-base font-semibold text-white">Aprobaciones pendientes</h2>
          <p className="mt-1 text-xs leading-5 text-[#94A3B8]">
            Aprobar o rechazar actualiza el demo. No se envían correos ni mensajes.
          </p>
          <ul className="mt-4 grid gap-3 lg:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
            {cola.map((propuesta) => (
              <AprobacionCard
                key={propuesta.id}
                propuesta={propuesta}
                bloqueada={autonomia[propuesta.accionId] === "prohibido"}
                onApprove={onApprove}
                onReject={onReject}
                onOpenPoliza={onOpenPoliza}
              />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function Kpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className={cn(cardClass, "min-w-0 px-3 py-3 sm:px-4 sm:py-4")}>
      <p className="text-xs font-medium text-[#94A3B8]">{label}</p>
      <p className="mt-2 truncate font-mono text-lg font-medium tracking-tight text-white sm:text-2xl">{value}</p>
      <p className="mt-1 text-[11px] leading-4 text-[#94A3B8] sm:text-xs">{hint}</p>
    </div>
  );
}

function AprobacionCard({
  propuesta,
  bloqueada,
  onApprove,
  onReject,
  onOpenPoliza,
}: {
  propuesta: AgentProposal;
  bloqueada: boolean;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onOpenPoliza: (id: string) => void;
}) {
  const pendiente = propuesta.estado === "pendiente";
  return (
    <li
      className={cn(
        "flex min-w-0 flex-col rounded-xl border border-white/10 bg-[#0E1628] p-3.5",
        propuesta.estado === "ejecutada" && "border-emerald-400/30",
        propuesta.estado === "rechazada" && "opacity-70",
        propuesta.estado === "aprobada" && "border-[#3B82F6]/50",
      )}
    >
      <p className="text-sm font-semibold leading-5 text-white">{propuesta.titulo}</p>
      {propuesta.monto ? (
        <p className="mt-1 font-mono text-sm text-white">{formatMxn(propuesta.monto)}</p>
      ) : null}
      <p className="mt-2 flex-1 text-sm leading-6 text-[#CBD5E1]">{propuesta.detalle}</p>
      {propuesta.polizaId ? (
        <button
          type="button"
          className={cn(btnText, "mt-3 self-start")}
          onClick={() => {
            if (propuesta.polizaId) onOpenPoliza(propuesta.polizaId);
          }}
        >
          Ver póliza
        </button>
      ) : null}
      <div className="mt-3 space-y-2">
        {pendiente ? (
          <>
            {bloqueada ? (
              <p className="text-xs leading-5 text-[#FBBF24]">
                Esta acción está en Prohibido. Cámbiala en Agentes IA si quieres permitirla.
              </p>
            ) : null}
            <button type="button" className={btnPrimary} disabled={bloqueada} onClick={() => onApprove(propuesta.id)}>
              Aprobar
            </button>
            <button type="button" className={btnGhost} onClick={() => onReject(propuesta.id)}>
              Rechazar
            </button>
          </>
        ) : (
          <EstadoPropuesta estado={propuesta.estado} />
        )}
      </div>
    </li>
  );
}

function EstadoPropuesta({ estado }: { estado: AgentProposal["estado"] }) {
  if (estado === "aprobada") {
    return (
      <p className="flex items-center gap-2 text-sm font-semibold text-[#93C5FD]">
        <span className="size-1.5 rounded-full bg-[#3B82F6] motion-safe:animate-pulse" aria-hidden="true" />
        Ejecutando…
      </p>
    );
  }
  if (estado === "ejecutada") {
    return <p className="text-sm font-semibold text-emerald-300">Ejecutada en el demo</p>;
  }
  if (estado === "rechazada") {
    return <p className="text-sm font-semibold text-[#94A3B8]">Rechazada</p>;
  }
  return null;
}
