import { CARTERA } from "@/lib/demo/data";
import { formatEntero, formatMxn } from "@/lib/demo/format";
import { Logo } from "@/components/logo";

const NAV = ["Centro de mando", "Póliza 360°", "Agentes IA"];

export function DemoPreview() {
  return (
    <div className="flex overflow-hidden rounded-2xl border border-[#243044] bg-[#0B1220] text-white shadow-[0_24px_70px_-36px_rgba(17,24,39,0.7)]">
      <div className="hidden w-40 shrink-0 flex-col border-r border-white/10 bg-[#0E1628] p-3 sm:flex">
        <Logo variant="dark" className="h-5" />
        <ul className="mt-4 space-y-1">
          {NAV.map((item, index) => (
            <li
              key={item}
              className={
                index === 0
                  ? "rounded-lg bg-[#3B82F6] px-2.5 py-2 text-[11px] font-semibold"
                  : "rounded-lg px-2.5 py-2 text-[11px] font-medium text-[#94A3B8]"
              }
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 flex-1 p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold">Centro de mando</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F59E0B]/15 px-2 py-0.5 text-[10px] font-semibold text-[#FBBF24]">
            <span className="size-1.5 rounded-full bg-[#F59E0B]" />
            Datos ficticios
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <MiniKpi label="Pólizas activas" value={formatEntero(CARTERA.polizasActivas)} />
          <MiniKpi label="Primas por cobrar" value={formatMxn(CARTERA.primasPorCobrar)} />
          <MiniKpi label="Comisiones pendientes" value={formatMxn(CARTERA.comisionesPendientes)} />
          <MiniKpi label="Renovaciones próximas" value={formatEntero(CARTERA.renovacionesProximas)} />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#121A2F] p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#94A3B8]">Excepción</p>
            <p className="mt-1 text-xs font-semibold leading-5">Recibo no encontrado tras endoso</p>
            <p className="mt-1 text-[11px] leading-4 text-[#94A3B8]">Chubb · el endoso sustituye el recibo</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#121A2F] p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#94A3B8]">Aprobación</p>
            <p className="mt-1 text-xs font-semibold leading-5">Reclamo de comisiones a AXA</p>
            <p className="mt-1 font-mono text-[11px] text-white">{formatMxn(18420)}</p>
            <span className="mt-2 flex h-8 items-center justify-center rounded-lg bg-[#3B82F6] text-xs font-semibold">
              Aprobar
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniKpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/10 bg-[#121A2F] px-2.5 py-2">
      <p className="truncate text-[10px] text-[#94A3B8]">{label}</p>
      <p className="mt-1 truncate font-mono text-sm font-medium tracking-tight">{value}</p>
    </div>
  );
}
