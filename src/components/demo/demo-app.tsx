"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";

import { AgentsView } from "@/components/demo/agents-view";
import { CommandCenterView } from "@/components/demo/command-center-view";
import { focusRing } from "@/components/demo/demo-ui";
import { PolicyView } from "@/components/demo/policy-view";
import { Logo } from "@/components/logo";
import { ACCIONES, AGENT_RUNS, CARTERA, EXCEPCIONES, LIVE_RUNS, PROPUESTAS } from "@/lib/demo/data";
import { NIVEL_LABEL } from "@/lib/demo/format";
import { readMetaConsent, subscribeMetaConsent } from "@/lib/consent";
import { trackMetaDemoView } from "@/lib/meta-pixel";
import { CTA_LABEL } from "@/lib/site";
import type { AgentProposal, AgentRun, Excepcion, NivelAutonomia } from "@/lib/demo/types";
import { cn } from "@/lib/utils";

type Vista = "mando" | "poliza" | "agentes";
type ExcepcionUi = Excepcion & { estado: "abierta" | "revisada" };

const NAV: { id: Vista; label: string; short: string }[] = [
  { id: "mando", label: "Centro de mando", short: "Centro" },
  { id: "poliza", label: "Póliza 360°", short: "Póliza" },
  { id: "agentes", label: "Agentes IA", short: "Agentes" },
];

export function DemoApp() {
  const [vista, setVista] = useState<Vista>("mando");
  const [polizaId, setPolizaId] = useState("pol-chubb");
  const [propuestas, setPropuestas] = useState<AgentProposal[]>(() => PROPUESTAS.map((item) => ({ ...item })));
  const [excepciones, setExcepciones] = useState<ExcepcionUi[]>(() =>
    EXCEPCIONES.map((item) => ({ ...item, estado: "abierta" as const })),
  );
  const [mostrarRevisadas, setMostrarRevisadas] = useState(false);
  const [autonomia, setAutonomia] = useState<Record<string, NivelAutonomia>>(() =>
    Object.fromEntries(ACCIONES.map((accion) => [accion.id, accion.nivelInicial])),
  );
  const [runs, setRuns] = useState<AgentRun[]>(AGENT_RUNS);
  const [freshRunId, setFreshRunId] = useState<string | null>(null);
  const [anuncio, setAnuncio] = useState("");

  const propuestasRef = useRef(propuestas);
  const autonomiaRef = useRef(autonomia);
  const timers = useRef<number[]>([]);
  const headingRef = useRef<HTMLDivElement>(null);
  const firstView = useRef(true);

  useEffect(() => {
    propuestasRef.current = propuestas;
  }, [propuestas]);

  useEffect(() => {
    autonomiaRef.current = autonomia;
  }, [autonomia]);

  const metaConsent = useSyncExternalStore(subscribeMetaConsent, readMetaConsent, () => null);

  useEffect(() => {
    if (metaConsent !== "accepted") return;
    return trackMetaDemoView();
  }, [metaConsent]);

  useEffect(() => {
    const body = document.body;
    const root = document.documentElement;
    const previousBody = body.style.backgroundColor;
    const previousScheme = root.style.colorScheme;
    body.style.backgroundColor = "#0B1220";
    root.style.colorScheme = "dark";
    return () => {
      body.style.backgroundColor = previousBody;
      root.style.colorScheme = previousScheme;
    };
  }, []);

  useEffect(() => {
    const bag = timers.current;
    return () => {
      for (const timer of bag) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    let index = 0;
    let timer = 0;
    const push = () => {
      const pendientes = propuestasRef.current.some(
        (item) => item.id === "prop-whatsapp" && (item.estado === "pendiente" || item.estado === "aprobada"),
      );
      while (index < LIVE_RUNS.length && LIVE_RUNS[index].si === "whatsapp-pendiente" && !pendientes) {
        index += 1;
      }
      if (index >= LIVE_RUNS.length) return;
      const template = LIVE_RUNS[index];
      index += 1;
      const id = `live-${Date.now()}`;
      const entry: AgentRun = {
        id,
        agenteId: template.agenteId,
        timestamp: new Date().toISOString(),
        resumen: template.resumen,
      };
      setFreshRunId(id);
      setAnuncio(template.resumen);
      setRuns((current) => [entry, ...current].slice(0, 40));
      timer = window.setTimeout(push, 7000);
    };
    timer = window.setTimeout(push, 4000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    window.scrollTo(0, 0);
    headingRef.current?.querySelector("h1")?.focus({ preventScroll: true });
  }, [vista]);

  function pushRun(partial: Omit<AgentRun, "id" | "timestamp">) {
    const id = `run-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setFreshRunId(id);
    setAnuncio(partial.resumen);
    setRuns((current) => [{ ...partial, id, timestamp: new Date().toISOString() }, ...current].slice(0, 40));
  }

  function aprobar(id: string, via: "humano" | "automatico" = "humano") {
    const propuesta = propuestasRef.current.find((item) => item.id === id);
    if (!propuesta || propuesta.estado !== "pendiente") return;
    if (autonomiaRef.current[propuesta.accionId] === "prohibido") return;
    propuestasRef.current = propuestasRef.current.map((item) =>
      item.id === id ? { ...item, estado: "aprobada" } : item,
    );
    setPropuestas(propuestasRef.current);
    const timer = window.setTimeout(() => {
      setPropuestas((current) =>
        current.map((item) =>
          item.id === id && item.estado === "aprobada" ? { ...item, estado: "ejecutada" as const } : item,
        ),
      );
      pushRun({
        agenteId: via === "automatico" ? propuesta.agenteId : "humano",
        resumen:
          via === "automatico"
            ? `«${propuesta.titulo}» se ejecutó porque la acción está en Automático. En este demo no se envió nada.`
            : `Aprobaste «${propuesta.titulo}». Quedó ejecutada en el demo. No se envió ningún correo ni mensaje.`,
      });
    }, 1400);
    timers.current.push(timer);
  }

  function rechazar(id: string) {
    const propuesta = propuestasRef.current.find((item) => item.id === id);
    if (!propuesta || propuesta.estado !== "pendiente") return;
    const next = propuestasRef.current.map((item) =>
      item.id === id ? { ...item, estado: "rechazada" as const } : item,
    );
    propuestasRef.current = next;
    setPropuestas(next);
    pushRun({
      agenteId: "humano",
      resumen: `Rechazaste «${propuesta.titulo}». El agente no la va a correr.`,
    });
  }

  function cambiarAutonomia(accionId: string, nivel: NivelAutonomia) {
    if (autonomiaRef.current[accionId] === nivel) return;
    const next = { ...autonomiaRef.current, [accionId]: nivel };
    autonomiaRef.current = next;
    setAutonomia(next);
    const accion = ACCIONES.find((item) => item.id === accionId);
    pushRun({
      agenteId: "humano",
      resumen: `Dejaste «${accion?.etiqueta ?? accionId}» en ${NIVEL_LABEL[nivel]}.`,
    });
    if (nivel === "automatico") {
      for (const propuesta of propuestasRef.current) {
        if (propuesta.accionId === accionId && propuesta.estado === "pendiente") {
          aprobar(propuesta.id, "automatico");
        }
      }
    }
  }

  function abrirPoliza(id: string) {
    setPolizaId(id);
    setVista("poliza");
  }

  const gnpCorregida = propuestas.some((item) => item.efecto === "corregir-vigencia-gnp" && item.estado === "ejecutada");
  const renovaciones = CARTERA.renovacionesProximas - (gnpCorregida ? 1 : 0);
  const pendientes = propuestas.filter((item) => item.estado === "pendiente").length;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0B1220] text-white">
        <a
        href="#demo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#111827]"
      >
        Saltar al contenido
      </a>
      <p className="sr-only" aria-live="polite">
        {anuncio}
      </p>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1220]/95 backdrop-blur md:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className={cn("rounded-md", focusRing)}>
            <Logo variant="dark" className="h-6" />
          </Link>
          <Link
            href="/#acceso-anticipado"
            className={cn(
              "inline-flex h-9 shrink-0 items-center rounded-lg bg-[#3B82F6] px-3 text-[12px] font-semibold text-white",
              focusRing,
            )}
          >
            {CTA_LABEL}
          </Link>
        </div>
        <p className="flex items-center gap-1.5 px-4 pb-2.5 text-xs font-medium text-[#FBBF24]">
          <span className="size-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
          Demo con datos ficticios
        </p>
      </header>

      <div className="md:grid md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="sticky top-0 hidden h-screen flex-col overflow-y-auto border-r border-white/10 bg-[#0E1628] px-4 py-5 md:flex">
          <Link href="/" className={cn("rounded-md", focusRing)}>
            <Logo variant="dark" className="h-7" />
          </Link>
          <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#FBBF24]">
            <span className="size-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            Demo con datos ficticios
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">{CARTERA.despacho}</p>
          <nav className="mt-6 flex flex-col gap-1" aria-label="Demo">
            {NAV.map((item) => (
              <NavButton
                key={item.id}
                id={item.id}
                label={item.label}
                active={vista === item.id}
                badge={item.id === "mando" ? pendientes : 0}
                onClick={() => setVista(item.id)}
              />
            ))}
          </nav>
          <div className="mt-auto pt-6">
            <Link
              href="/#acceso-anticipado"
              className={cn(
                "inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#3B82F6] px-3 text-center text-sm font-semibold text-white hover:bg-[#2563EB]",
                focusRing,
              )}
            >
              {CTA_LABEL}
            </Link>
            <p className="mt-3 text-[11px] leading-5 text-[#94A3B8]">
              Promotoría Alameda es un despacho ficticio. Ningún dato es de un cliente real.
            </p>
          </div>
        </aside>

        <div ref={headingRef} className="min-w-0">
          <main id="demo" className="mx-auto w-full max-w-6xl px-4 py-5 pb-28 sm:px-6 sm:py-8 md:pb-10">
            {vista === "mando" ? (
              <CommandCenterView
                propuestas={propuestas}
                excepciones={excepciones}
                mostrarRevisadas={mostrarRevisadas}
                onToggleRevisadas={() => setMostrarRevisadas((value) => !value)}
                autonomia={autonomia}
                renovaciones={renovaciones}
                gnpCorregida={gnpCorregida}
                onApprove={(id) => aprobar(id)}
                onReject={rechazar}
                onReview={(id) =>
                  setExcepciones((current) =>
                    current.map((item) => (item.id === id ? { ...item, estado: "revisada" } : item)),
                  )
                }
                onOpenPoliza={abrirPoliza}
              />
            ) : null}
            {vista === "poliza" ? (
              <PolicyView
                polizaId={polizaId}
                propuestas={propuestas}
                gnpCorregida={gnpCorregida}
                onSelect={setPolizaId}
              />
            ) : null}
            {vista === "agentes" ? (
              <AgentsView
                propuestas={propuestas}
                autonomia={autonomia}
                runs={runs}
                freshRunId={freshRunId}
                onAutonomy={cambiarAutonomia}
              />
            ) : null}
          </main>
        </div>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0E1628]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        aria-label="Demo"
      >
        <div className="grid grid-cols-3">
          {NAV.map((item) => {
            const active = vista === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => setVista(item.id)}
                className={cn(
                  "relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold",
                  focusRing,
                  active ? "text-white" : "text-[#94A3B8]",
                )}
              >
                <NavIcon id={item.id} />
                {item.short}
                {item.id === "mando" && pendientes > 0 ? (
                  <span className="absolute right-5 top-2 inline-flex min-w-4 justify-center rounded-full bg-[#3B82F6] px-1 text-[10px] leading-4 text-white">
                    {pendientes}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function NavButton({
  id,
  label,
  active,
  badge,
  onClick,
}: {
  id: Vista;
  label: string;
  active: boolean;
  badge: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold",
        focusRing,
        active ? "bg-[#3B82F6] text-white" : "text-[#CBD5E1] hover:bg-white/5",
      )}
    >
      <NavIcon id={id} />
      <span className="min-w-0 flex-1">{label}</span>
      {badge > 0 ? (
        <span className={cn("rounded-full px-1.5 text-[11px] leading-5", active ? "bg-white/20" : "bg-[#3B82F6] text-white")}>
          {badge}
        </span>
      ) : null}
    </button>
  );
}

function NavIcon({ id }: { id: Vista }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true as const };
  if (id === "mando") {
    return (
      <svg {...common}>
        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "poliza") {
    return (
      <svg {...common}>
        <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M14 3.5V8h4.5M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5.5 19.5c1.2-2.8 3.4-4 6.5-4s5.3 1.2 6.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
