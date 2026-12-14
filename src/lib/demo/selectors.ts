import {
  AGENTES,
  CAMPOS,
  CLIENTES,
  COMISIONES,
  ENDOSOS,
  RECIBOS,
  TRAMITES,
} from "@/lib/demo/data";
import type {
  AgentProposal,
  CampoPoliza,
  Cliente,
  Comision,
  Endoso,
  EstadoPoliza,
  Poliza,
  Recibo,
  Tramite,
} from "@/lib/demo/types";

export function clienteDe(id: string): Cliente {
  const cliente = CLIENTES.find((item) => item.id === id);
  if (!cliente) throw new Error(`Cliente desconocido: ${id}`);
  return cliente;
}

export function recibosDe(polizaId: string): Recibo[] {
  return RECIBOS.filter((recibo) => recibo.polizaId === polizaId);
}

export function endososDe(polizaId: string): Endoso[] {
  return ENDOSOS.filter((endoso) => endoso.polizaId === polizaId);
}

export function comisionDe(polizaId: string): Comision | undefined {
  return COMISIONES.find((comision) => comision.polizaId === polizaId);
}

export function camposDe(polizaId: string): CampoPoliza[] {
  return CAMPOS.filter((campo) => campo.polizaId === polizaId);
}

export function tramitesDe(polizaId: string): Tramite[] {
  return TRAMITES.filter((tramite) => tramite.polizaId === polizaId);
}

export type NodoLinea =
  | { kind: "recibo"; recibo: Recibo }
  | { kind: "endoso"; endoso: Endoso; sustituye: Recibo };

export function lineaDeRecibos(recibos: Recibo[], endosos: Endoso[]): NodoLinea[] {
  const nodes: NodoLinea[] = [];
  const usados = new Set<string>();

  for (const recibo of recibos) {
    if (recibo.estado === "sustituido" && recibo.sustituidoPorEndosoId) {
      const endoso = endosos.find((item) => item.id === recibo.sustituidoPorEndosoId);
      if (endoso && !usados.has(endoso.id)) {
        usados.add(endoso.id);
        nodes.push({ kind: "endoso", endoso, sustituye: recibo });
      }
      continue;
    }
    nodes.push({ kind: "recibo", recibo });
  }

  return nodes;
}

export function recibosPorCobrar(recibos: Recibo[]): Recibo[] {
  return recibos.filter((recibo) => recibo.estado === "pendiente" || recibo.estado === "vencido");
}

export function nombreAgente(agenteId: string): string {
  if (agenteId === "humano") return "Tú";
  return AGENTES.find((agente) => agente.id === agenteId)?.nombre ?? "Agente";
}

export type EstadoAgenteUi = "activo" | "esperando-aprobacion" | "ejecutando";

export function estadoAgente(agenteId: string, propuestas: AgentProposal[]): EstadoAgenteUi {
  const propias = propuestas.filter((propuesta) => propuesta.agenteId === agenteId);
  if (propias.some((propuesta) => propuesta.estado === "aprobada")) return "ejecutando";
  if (propias.some((propuesta) => propuesta.estado === "pendiente")) return "esperando-aprobacion";
  return "activo";
}

export function vigenciaEfectiva(poliza: Poliza, gnpCorregida: boolean): { inicio: string; fin: string } {
  if (poliza.vigenciaRegistroFin && !(poliza.id === "pol-gnp" && gnpCorregida)) {
    return { inicio: poliza.vigenciaInicio, fin: poliza.vigenciaRegistroFin };
  }
  return { inicio: poliza.vigenciaInicio, fin: poliza.vigenciaFin };
}

export function estadoEfectivo(poliza: Poliza, gnpCorregida: boolean): EstadoPoliza {
  if (poliza.id === "pol-gnp" && gnpCorregida) return "vigente";
  return poliza.estado;
}

export function camposEfectivos(campos: CampoPoliza[], gnpCorregida: boolean): CampoPoliza[] {
  if (!gnpCorregida) return campos;
  return campos
    .filter((campo) => campo.id !== "campo-pol-gnp-vigencia-crm")
    .map((campo) =>
      campo.id === "campo-pol-gnp-vigencia-portal"
        ? {
            ...campo,
            etiqueta: "Vigencia",
            fuente: "humano",
            confianza: 100,
            nota: "Corregida en el demo con el dato del portal.",
          }
        : campo,
    );
}

export function propuestaEjecutada(propuestas: AgentProposal[], id: string): boolean {
  return propuestas.some((propuesta) => propuesta.id === id && propuesta.estado === "ejecutada");
}
