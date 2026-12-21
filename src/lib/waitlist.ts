export const CARTERA_OPTIONS = [
  { value: "menos-100", label: "Menos de 100 pólizas" },
  { value: "100-500", label: "100–500" },
  { value: "500-2000", label: "500–2,000" },
  { value: "mas-2000", label: "Más de 2,000" },
] as const;

export type Cartera = (typeof CARTERA_OPTIONS)[number]["value"];
export type WaitlistSource = "hero" | "form" | "meta_form";
export type WaitlistStatus = "created" | "updated" | "duplicate";

export type WaitlistInput = {
  source: WaitlistSource;
  nombre: string | null;
  email: string;
  whatsapp: string | null;
  cartera: Cartera | null;
  crm: string | null;
};

export type Lead = WaitlistInput & {
  id: string;
  createdAt: string;
  updatedAt: string;
  /** Set after the welcome email is accepted by Resend. */
  welcomeSentAt?: string;
};

export type FieldErrors = Partial<
  Record<"nombre" | "email" | "whatsapp" | "cartera" | "crm", string>
>;

const EMAIL =
  /^[A-Z0-9._%+-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

const NAME = /^[\p{L}][\p{L}\s.'’-]{1,79}$/u;

export function isCartera(value: string): value is Cartera {
  return CARTERA_OPTIONS.some((option) => option.value === value);
}

export function carteraLabel(value: Cartera | null): string {
  if (!value) return "";
  return CARTERA_OPTIONS.find((option) => option.value === value)?.label ?? "";
}

function cleanText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim();
}

function isEmail(value: string): boolean {
  if (value.length < 6 || value.length > 120) return false;
  if (value.includes("..")) return false;
  return EMAIL.test(value);
}

export function validateWaitlist(raw: unknown):
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; value: WaitlistInput }
  | { ok: false; errors: FieldErrors; message: string } {
  if (!raw || typeof raw !== "object") {
    return {
      ok: false,
      errors: {},
      message: "No pudimos leer el formulario. Intenta de nuevo.",
    };
  }

  const body = raw as Record<string, unknown>;
  const honeypot = cleanText(body.orq_hp);
  if (honeypot) {
    return { ok: true, honeypot: true };
  }

  const source: WaitlistSource =
    body.source === "hero" ? "hero" : body.source === "meta_form" ? "meta_form" : "form";
  const nombre = cleanText(body.nombre);
  const email = cleanText(body.email).toLowerCase();
  const whatsappRaw = cleanText(body.whatsapp);
  const carteraRaw = cleanText(body.cartera);
  const crm = cleanText(body.crm);
  const errors: FieldErrors = {};

  if (source === "form" && !nombre) {
    errors.nombre = "Escribe tu nombre completo.";
  } else if (nombre && (!NAME.test(nombre) || !/\p{L}/u.test(nombre))) {
    errors.nombre = "Escribe tu nombre, sin números ni enlaces.";
  }

  if (!email) {
    errors.email = "Escribe tu correo electrónico.";
  } else if (!isEmail(email)) {
    errors.email = "Ese correo no parece válido.";
  }

  let whatsapp: string | null = null;
  if (whatsappRaw) {
    const compact = whatsappRaw.replace(/[\s().-]/g, "");
    if (!/^\+?\d{10,15}$/.test(compact)) {
      errors.whatsapp = "Revisa el WhatsApp. Usa lada, por ejemplo 55 1234 5678.";
    } else {
      whatsapp = compact;
    }
  }

  if (crm.length > 80) {
    errors.crm = "Ese nombre de CRM es demasiado largo.";
  }

  let cartera: Cartera | null = null;
  if (carteraRaw) {
    if (!isCartera(carteraRaw)) {
      errors.cartera = "Elige un tamaño de cartera de la lista.";
    } else {
      cartera = carteraRaw;
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors,
      message: "Revisa los campos marcados.",
    };
  }

  return {
    ok: true,
    honeypot: false,
    value: {
      source,
      nombre: nombre || null,
      email,
      whatsapp,
      cartera,
      crm: crm || null,
    },
  };
}

export function waitlistMessage(
  status: WaitlistStatus,
  lead: Pick<Lead, "nombre" | "email">,
): string {
  const first = lead.nombre?.split(" ")[0];
  if (status === "duplicate") {
    return `Este correo ya está en la lista. Te escribimos a ${lead.email} cuando el acceso anticipado esté listo, sin spam.`;
  }
  if (status === "updated") {
    return first
      ? `Actualizamos tus datos, ${first}. Ya estabas en la lista. Te escribimos a ${lead.email} cuando haya lugar.`
      : `Actualizamos tus datos. Ya estabas en la lista. Te escribimos a ${lead.email} cuando haya lugar.`;
  }
  return first
    ? `Listo, ${first}. Quedaste en el acceso anticipado. Te escribimos a ${lead.email} cuando haya lugar.`
    : `Listo. Quedaste en el acceso anticipado. Te escribimos a ${lead.email} cuando haya lugar.`;
}
