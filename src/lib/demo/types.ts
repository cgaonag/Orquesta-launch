/**
 * Contrato de datos del demo. Un backend puede reemplazar `data.ts`
 * y reutilizar estas entidades: Cliente, Poliza, Recibo, Endoso,
 * Comision, AgentRun y AgentProposal. Todo el contenido es ficticio.
 */

export type Fuente = "portal" | "pdf" | "agente-ia" | "humano";

export type HistorialPagos = "bueno" | "regular" | "irregular";

export type NivelRiesgo = "bajo" | "medio" | "alto";

export type Cliente = {
  id: string;
  nombre: string;
  tipo: "persona" | "moral";
  ciudad: string;
  historialPagos: HistorialPagos;
  riesgo: NivelRiesgo;
  resumenIa: string;
};

export type EstadoPoliza = "vigente" | "por-vencer" | "vencida";

export type Poliza = {
  id: string;
  numero: string;
  clienteId: string;
  aseguradora: string;
  ramo: string;
  /** Vigencia que reporta la aseguradora. */
  vigenciaInicio: string;
  vigenciaFin: string;
  /**
   * Cierre capturado en el CRM del despacho, cuando no coincide
   * con la vigencia de la aseguradora.
   */
  vigenciaRegistroFin?: string;
  primaNeta: number;
  /** Porcentaje de comisión sin IVA. Null si nadie lo ha capturado. */
  comisionPctSinIva: number | null;
  claveAgente: string;
  estado: EstadoPoliza;
};

export type EstadoRecibo = "pagado" | "pendiente" | "vencido" | "sustituido";

export type Recibo = {
  id: string;
  polizaId: string;
  numero: string;
  parcialidad: string;
  vencimiento: string;
  monto: number;
  estado: EstadoRecibo;
  /** Endoso que reemplazó este recibo. Solo si estado es sustituido. */
  sustituidoPorEndosoId?: string;
  /** Recibo anterior al que este sustituye. */
  sustituyeReciboId?: string;
};

export type Endoso = {
  id: string;
  polizaId: string;
  numero: string;
  fecha: string;
  descripcion: string;
  sustituyeReciboId?: string;
};

export type EstadoComision = "cuadrada" | "diferencia" | "pendiente" | "sin-porcentaje";

export type Comision = {
  id: string;
  polizaId: string;
  pctSinIva: number | null;
  esperada: number | null;
  pagada: number;
  periodo: string;
  estado: EstadoComision;
  nota: string;
};

export type CampoPoliza = {
  id: string;
  polizaId: string;
  etiqueta: string;
  valor: string;
  fuente: Fuente;
  /** 0–100. */
  confianza: number;
  nota?: string;
};

export type Excepcion = {
  id: string;
  tipo: "recibo" | "poliza" | "comision";
  titulo: string;
  detalle: string;
  polizaId: string;
  agenteId: string;
  detectadaEn: string;
};

export type EstadoPropuesta = "pendiente" | "aprobada" | "ejecutada" | "rechazada";

export type EfectoPropuesta = "corregir-vigencia-gnp";

export type AgentProposal = {
  id: string;
  agenteId: string;
  accionId: string;
  titulo: string;
  detalle: string;
  monto?: number;
  polizaId?: string;
  estado: EstadoPropuesta;
  efecto?: EfectoPropuesta;
};

export type Agente = {
  id: string;
  nombre: string;
  descripcion: string;
};

export type AgentRun = {
  id: string;
  agenteId: string;
  /** ISO 8601 con zona horaria. */
  timestamp: string;
  resumen: string;
};

export type NivelAutonomia = "automatico" | "requiere-aprobacion" | "prohibido";

export type AccionAutonomia = {
  id: string;
  etiqueta: string;
  descripcion: string;
  nivelInicial: NivelAutonomia;
};

export type CarteraResumen = {
  despacho: string;
  polizasActivas: number;
  primasPorCobrar: number;
  comisionesPendientes: number;
  renovacionesProximas: number;
  corte: string;
};

export type Tramite = {
  id: string;
  polizaId: string;
  equipo: string;
  titulo: string;
  sla: string;
};

export type LiveRun = {
  agenteId: string;
  resumen: string;
  /** Se omite si el recordatorio de WhatsApp ya no está pendiente. */
  si?: "whatsapp-pendiente";
};
