import { POLIZAS } from "@/lib/demo/data";
import { formatFecha, formatMxn, formatPct, formatRango } from "@/lib/demo/format";
import {
  camposDe,
  camposEfectivos,
  clienteDe,
  comisionDe,
  endososDe,
  estadoEfectivo,
  lineaDeRecibos,
  recibosDe,
  recibosPorCobrar,
  tramitesDe,
  vigenciaEfectiva,
  type NodoLinea,
} from "@/lib/demo/selectors";
import type { AgentProposal, EstadoRecibo } from "@/lib/demo/types";
import { cardClass, EstadoPolizaBadge, focusRing, FuenteBadge, Panel } from "@/components/demo/demo-ui";
import { cn } from "@/lib/utils";

const RECIBO_LABEL: Record<EstadoRecibo, string> = {
  pagado: "Pagado",
  pendiente: "Por cobrar",
  vencido: "Vencido",
  sustituido: "Sustituido",
};

export function PolicyView({
  polizaId,
  propuestas,
  gnpCorregida,
  onSelect,
}: {
  polizaId: string;
  propuestas: AgentProposal[];
  gnpCorregida: boolean;
  onSelect: (id: string) => void;
}) {
  const poliza = POLIZAS.find((item) => item.id === polizaId) ?? POLIZAS[0];
  const cliente = clienteDe(poliza.clienteId);
  const vigencia = vigenciaEfectiva(poliza, gnpCorregida);
  const estado = estadoEfectivo(poliza, gnpCorregida);
  const recibos = recibosDe(poliza.id);
  const nodos = lineaDeRecibos(recibos, endososDe(poliza.id));
  const porCobrar = recibosPorCobrar(recibos);
  const comision = comisionDe(poliza.id);
  const campos = camposEfectivos(camposDe(poliza.id), gnpCorregida);
  const tramites = tramitesDe(poliza.id);
  const reclamoEnviado = propuestas.some(
    (item) => item.polizaId === poliza.id && item.id === "prop-axa" && item.estado === "ejecutada",
  );

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 tabIndex={-1} className="text-2xl font-semibold tracking-tight text-white outline-none sm:text-3xl">
            Póliza {poliza.aseguradora} {poliza.numero}
          </h1>
          <p className="mt-2 text-sm text-[#CBD5E1] sm:text-base">
            {cliente.nombre} <span className="text-[#94A3B8]">(cliente ficticio)</span>
          </p>
          <p className="mt-1 text-sm text-[#94A3B8]">
            {poliza.ramo} · {formatRango(vigencia.inicio, vigencia.fin)}
          </p>
        </div>
        <EstadoPolizaBadge estado={estado} />
      </header>

      <label className="block md:hidden">
        <span className="mb-1.5 block text-xs font-medium text-[#94A3B8]">Póliza del demo</span>
        <select
          value={poliza.id}
          onChange={(event) => onSelect(event.target.value)}
          className={cn(
            "h-11 w-full rounded-xl border border-white/10 bg-[#121A2F] px-3 text-sm text-white",
            focusRing,
          )}
        >
          {POLIZAS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.aseguradora} {item.numero} · {clienteDe(item.clienteId).nombre}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 md:grid-cols-[240px_minmax(0,1fr)]">
        <ul className="hidden md:block">
          {POLIZAS.map((item) => {
            const selected = item.id === poliza.id;
            const persona = clienteDe(item.clienteId);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelect(item.id)}
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "mb-2 w-full rounded-xl border px-3 py-2.5 text-left",
                    focusRing,
                    selected ? "border-[#3B82F6] bg-[#3B82F6]/10" : "border-white/10 hover:bg-white/5",
                  )}
                >
                  <span className="block truncate text-sm font-semibold text-white">{persona.nombre}</span>
                  <span className="mt-0.5 block truncate text-xs text-[#94A3B8]">
                    {item.aseguradora} · {item.numero}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="min-w-0 space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Panel title="Datos de la póliza">
              <ul className="space-y-3">
                {campos.map((campo) => (
                  <li key={campo.id} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-[#94A3B8]">{campo.etiqueta}</p>
                        <p className="mt-0.5 text-sm font-medium text-white">{campo.valor}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <FuenteBadge fuente={campo.fuente} />
                        <span className="font-mono text-xs text-[#94A3B8]">{campo.confianza}%</span>
                      </div>
                    </div>
                    {campo.nota ? <p className="mt-1.5 text-xs leading-5 text-[#FBBF24]">{campo.nota}</p> : null}
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="Resumen del cliente">
              <p className="text-sm leading-6 text-[#E2E8F0]">{cliente.resumenIa}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#94A3B8]">Ciudad</dt>
                  <dd className="text-right text-white">{cliente.ciudad}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#94A3B8]">Historial de pagos</dt>
                  <dd className="capitalize text-white">{cliente.historialPagos}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#94A3B8]">Riesgo</dt>
                  <dd className="capitalize text-white">{cliente.riesgo}</dd>
                </div>
              </dl>
              <div className="mt-4 flex items-center gap-2">
                <FuenteBadge fuente="agente-ia" />
                <span className="text-xs text-[#94A3B8]">Lectura de la última revisión</span>
              </div>
            </Panel>
          </div>

          <Panel title="Recibos">
            <LineaTiempo nodos={nodos} />
            <p className="mt-4 text-sm leading-6 text-[#CBD5E1]">
              Por cobrar en esta póliza:{" "}
              <span className="font-mono font-medium text-white">
                {formatMxn(porCobrar.reduce((sum, recibo) => sum + recibo.monto, 0))}
              </span>
              . Los recibos sustituidos por un endoso no entran a esa suma.
            </p>
          </Panel>

          {comision ? (
            <section className={cn(cardClass, "p-4 sm:p-5")}>
              <h2 className="text-base font-semibold text-white">Comisión esperada y pagada</h2>
              <p className="mt-1 text-xs text-[#94A3B8]">Porcentaje sin IVA. La prima neta es {formatMxn(poliza.primaNeta)}.</p>
              {comision.esperada == null || comision.pctSinIva == null ? (
                <p className="mt-4 text-sm leading-6 text-[#FBBF24]">{comision.nota}</p>
              ) : (
                <ComisionComparada
                  esperada={comision.esperada}
                  pagada={comision.pagada}
                  pct={comision.pctSinIva}
                  periodo={comision.periodo}
                  nota={comision.nota}
                  reclamoEnviado={reclamoEnviado}
                />
              )}
            </section>
          ) : null}

          <section className={cn(cardClass, "p-4 sm:p-5")}>
            <h2 className="text-base font-semibold text-white">Trámites</h2>
            {tramites.length === 0 ? (
              <p className="mt-3 text-sm text-[#94A3B8]">Sin trámites abiertos en esta póliza.</p>
            ) : (
              <ul className="mt-3 divide-y divide-white/10">
                {tramites.map((tramite) => (
                  <li key={tramite.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white">{tramite.titulo}</p>
                      <p className="text-xs text-[#94A3B8]">{tramite.equipo}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#F59E0B]/15 px-2 py-0.5 text-[11px] font-semibold text-[#FBBF24]">
                      {tramite.sla}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function LineaTiempo({ nodos }: { nodos: NodoLinea[] }) {
  return (
    <div className="max-w-full overflow-x-auto pb-1">
      <div className="relative min-w-[36rem] md:min-w-0">
        <div className="absolute left-5 right-5 top-5 h-px bg-white/15" aria-hidden="true" />
        <ol className="relative flex gap-3 md:justify-between">
          {nodos.map((nodo) =>
            nodo.kind === "endoso" ? (
              <li key={nodo.endoso.id} className="flex w-36 shrink-0 flex-col items-center text-center md:w-auto md:min-w-0 md:flex-1">
                <span className="z-10 flex size-10 items-center justify-center rounded-full border border-[#F59E0B]/50 bg-[#1C1408] text-[#FBBF24]">
                  <DocIcon sustituido />
                </span>
                <span className="mt-2 text-xs font-semibold text-[#FBBF24]">{nodo.endoso.numero}</span>
                <span className="mt-1 text-[11px] leading-4 text-[#CBD5E1]">Sustituye {nodo.sustituye.numero}</span>
                <span className="mt-1 text-[11px] leading-4 text-[#94A3B8]">{formatFecha(nodo.endoso.fecha)}</span>
              </li>
            ) : (
              <li key={nodo.recibo.id} className="flex w-28 shrink-0 flex-col items-center text-center md:w-auto md:min-w-0 md:flex-1">
                <span
                  className={cn(
                    "z-10 flex size-10 items-center justify-center rounded-full border",
                    nodo.recibo.estado === "pagado"
                      ? "border-white/20 bg-[#1B263B] text-white"
                      : "border-[#F59E0B]/40 bg-[#1C1408] text-[#FBBF24]",
                  )}
                >
                  <DocIcon />
                </span>
                <span className="mt-2 text-xs font-semibold text-white">{nodo.recibo.parcialidad}</span>
                <span className="mt-0.5 font-mono text-[10px] text-[#94A3B8]">{nodo.recibo.numero}</span>
                <span
                  className={cn(
                    "mt-1 text-[11px] font-medium",
                    nodo.recibo.estado === "pagado" ? "text-emerald-300" : "text-[#FBBF24]",
                  )}
                >
                  {RECIBO_LABEL[nodo.recibo.estado]}
                </span>
                <span className="mt-1 font-mono text-[11px] text-[#94A3B8]">{formatMxn(nodo.recibo.monto)}</span>
              </li>
            ),
          )}
        </ol>
      </div>
    </div>
  );
}

function ComisionComparada({
  esperada,
  pagada,
  pct,
  periodo,
  nota,
  reclamoEnviado,
}: {
  esperada: number;
  pagada: number;
  pct: number;
  periodo: string;
  nota: string;
  reclamoEnviado: boolean;
}) {
  const diferencia = esperada - pagada;
  const ratio = esperada > 0 ? Math.min(100, Math.round((pagada / esperada) * 100)) : 0;
  return (
    <div className="mt-4">
      <div
        className="h-2 overflow-hidden rounded-full bg-white/10"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={esperada}
        aria-valuenow={pagada}
        aria-label="Comisión pagada contra la esperada, sin IVA"
      >
        <div className="h-full rounded-full bg-[#3B82F6]" style={{ width: `${ratio}%` }} />
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        <div>
          <dt className="text-xs text-[#94A3B8]">Esperada</dt>
          <dd className="mt-1 font-mono text-sm font-medium text-white sm:text-base">{formatMxn(esperada)}</dd>
          <dd className="mt-1 text-[11px] leading-4 text-[#94A3B8]">{formatPct(pct)} sin IVA</dd>
        </div>
        <div>
          <dt className="text-xs text-[#94A3B8]">Pagada</dt>
          <dd className="mt-1 font-mono text-sm font-medium text-white sm:text-base">{formatMxn(pagada)}</dd>
          <dd className="mt-1 text-[11px] leading-4 text-[#94A3B8]">{periodo}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#94A3B8]">Diferencia</dt>
          <dd className={cn("mt-1 font-mono text-sm font-medium sm:text-base", diferencia === 0 ? "text-emerald-300" : "text-[#FBBF24]")}>
            {formatMxn(diferencia)}
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-sm leading-6 text-[#CBD5E1]">{nota}</p>
      {reclamoEnviado ? (
        <p className="mt-2 text-sm font-medium text-emerald-300">
          Reclamo marcado como enviado en el demo. La comisión sigue pendiente de pago.
        </p>
      ) : null}
    </div>
  );
}

function DocIcon({ sustituido = false }: { sustituido?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 3.5V8h4.5" stroke="currentColor" strokeWidth="1.6" />
      {sustituido ? <path d="M8 14.5h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /> : null}
    </svg>
  );
}
