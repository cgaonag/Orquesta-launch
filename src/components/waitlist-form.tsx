"use client";

import { useId, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trackMetaLead } from "@/lib/meta-pixel";
import { CTA_LABEL, OFFER_SHORT } from "@/lib/site";
import {
  CARTERA_OPTIONS,
  validateWaitlist,
  type FieldErrors,
  type WaitlistSource,
  type WaitlistStatus,
} from "@/lib/waitlist";
import { cn } from "@/lib/utils";

const PREFILL_EVENT = "orquesta:prefill";
const EMAIL_KEY = "orquesta-email";

type FormState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; status: WaitlistStatus; message: string; email: string }
  | { kind: "error"; message: string };

function rememberEmail(email: string) {
  sessionStorage.setItem(EMAIL_KEY, email);
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { email } }));
}

function subscribeRememberedEmail(onStoreChange: () => void) {
  window.addEventListener(PREFILL_EVENT, onStoreChange);
  return () => window.removeEventListener(PREFILL_EVENT, onStoreChange);
}

function readRememberedEmail() {
  return sessionStorage.getItem(EMAIL_KEY) ?? "";
}

function useRememberedEmail() {
  return useSyncExternalStore(subscribeRememberedEmail, readRememberedEmail, () => "");
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-danger">
      {message}
    </p>
  );
}

export function WaitlistForm({ variant }: { variant: "inline" | "full" }) {
  const source: WaitlistSource = variant === "inline" ? "hero" : "form";
  const baseId = useId();
  const rememberedEmail = useRememberedEmail();
  const [nombre, setNombre] = useState("");
  const [emailOverride, setEmailOverride] = useState<string | null>(null);
  const [whatsapp, setWhatsapp] = useState("");
  const [crm, setCrm] = useState("");
  const [cartera, setCartera] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const email = variant === "full" ? (emailOverride ?? rememberedEmail) : (emailOverride ?? "");

  function reset() {
    setState({ kind: "idle" });
    setErrors({});
    if (variant === "inline") setEmailOverride("");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const honeypot = String(new FormData(event.currentTarget).get("orq_hp") ?? "");
    const payload = {
      source,
      nombre: variant === "full" ? nombre : "",
      email,
      whatsapp: variant === "full" ? whatsapp : "",
      crm: variant === "full" ? crm : "",
      cartera: variant === "full" ? cartera : "",
      orq_hp: honeypot,
    };
    const parsed = validateWaitlist(payload);
    if (!parsed.ok) {
      setErrors(parsed.errors);
      setState({ kind: "error", message: parsed.message });
      return;
    }
    if (parsed.honeypot) {
      setState({
        kind: "success",
        status: "created",
        message: "Listo. Te escribimos cuando el acceso anticipado esté listo.",
        email,
      });
      return;
    }

    setErrors({});
    setState({ kind: "submitting" });

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        status?: WaitlistStatus;
        message?: string;
        errors?: FieldErrors;
      };
      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setState({
          kind: "error",
          message: data.message || "No pudimos enviarlo. Intenta de nuevo.",
        });
        return;
      }
      rememberEmail(parsed.value.email);
      if ((data.status ?? "created") === "created") trackMetaLead();
      setState({
        kind: "success",
        status: data.status ?? "created",
        message: data.message || "Listo. Te escribimos cuando el acceso anticipado esté listo.",
        email: parsed.value.email,
      });
    } catch {
      setState({
        kind: "error",
        message: "No pudimos enviarlo. Revisa tu conexión e intenta de nuevo.",
      });
    }
  }

  if (state.kind === "success") {
    return (
      <div
        role="status"
        className={cn(
          "rounded-2xl border border-success/25 bg-success/5 p-5",
          variant === "inline" && "mt-2",
        )}
      >
        <p className="font-display text-lg font-semibold tracking-tight text-ink">
          {state.status === "duplicate"
            ? "Ya estabas en la lista"
            : state.status === "updated"
              ? "Actualizamos tu lugar"
              : "Quedaste en el acceso anticipado"}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-ink-soft">{state.message}</p>
        <p className="mt-3 text-sm font-semibold leading-6 text-[#92400E]">{OFFER_SHORT}</p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {variant === "inline" ? (
            <a href="#acceso-anticipado" className="text-sm font-semibold text-cobalt hover:underline">
              Completar mis datos
            </a>
          ) : null}
          <button type="button" onClick={reset} className="text-sm font-semibold text-cobalt hover:underline">
            Registrar otro correo
          </button>
        </div>
      </div>
    );
  }

  const submitting = state.kind === "submitting";
  const nombreId = `${baseId}-nombre`;
  const emailId = `${baseId}-email`;
  const whatsappId = `${baseId}-whatsapp`;
  const crmId = `${baseId}-crm`;
  const carteraId = `${baseId}-cartera`;

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          No llenes este campo
          <input tabIndex={-1} autoComplete="off" name="orq_hp" defaultValue="" />
        </label>
      </div>

      <div className={cn(variant === "full" ? "grid gap-4" : "grid gap-3")}>
        {variant === "full" ? (
          <div className="grid gap-1.5">
            <Label htmlFor={nombreId}>
              Nombre completo <span className="text-cobalt">*</span>
            </Label>
            <Input
              id={nombreId}
              name="nombre"
              autoComplete="name"
              autoCapitalize="words"
              placeholder="Ana María López"
              value={nombre}
              aria-invalid={Boolean(errors.nombre)}
              aria-describedby={errors.nombre ? `${nombreId}-error` : undefined}
              onChange={(event) => setNombre(event.target.value)}
              required
            />
            <FieldError id={`${nombreId}-error`} message={errors.nombre} />
          </div>
        ) : (
          <Label htmlFor={emailId}>Correo electrónico</Label>
        )}

        <div className={cn("grid gap-1.5", variant === "inline" && "sm:grid-cols-[1fr_auto] sm:items-start sm:gap-3")}>
          {variant === "full" ? (
            <Label htmlFor={emailId}>
              Correo electrónico <span className="text-cobalt">*</span>
            </Label>
          ) : null}
          <div className={cn("grid gap-1.5", variant === "inline" && "sm:contents")}>
            <Input
              id={emailId}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="ana@tudespacho.com"
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${emailId}-error` : undefined}
              onChange={(event) => setEmailOverride(event.target.value)}
              required
              className={variant === "inline" ? "sm:col-start-1" : undefined}
            />
            {variant === "inline" ? (
              <Button type="submit" size="lg" disabled={submitting} className="sm:h-12">
                {submitting ? <Spinner /> : null}
                {submitting ? "Enviando…" : CTA_LABEL}
              </Button>
            ) : null}
          </div>
          {variant === "inline" ? (
            <div className="sm:col-span-2">
              <FieldError id={`${emailId}-error`} message={errors.email} />
            </div>
          ) : (
            <FieldError id={`${emailId}-error`} message={errors.email} />
          )}
        </div>

        {variant === "full" ? (
          <>
            <div className="grid gap-1.5">
              <Label htmlFor={crmId}>
                ¿Qué CRM utilizas? <span className="font-normal text-muted">opcional</span>
              </Label>
              <Input
                id={crmId}
                name="crm"
                autoComplete="off"
                placeholder="Ej. SICAS, ClickSeguros, Excel, sistema propio u otro"
                value={crm}
                maxLength={80}
                aria-invalid={Boolean(errors.crm)}
                aria-describedby={errors.crm ? `${crmId}-error` : undefined}
                onChange={(event) => setCrm(event.target.value)}
              />
              <FieldError id={`${crmId}-error`} message={errors.crm} />
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2 sm:gap-4">
              <div className="grid gap-1.5">
                <Label htmlFor={whatsappId}>WhatsApp <span className="font-normal text-muted">opcional</span></Label>
                <Input
                  id={whatsappId}
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="55 1234 5678"
                  value={whatsapp}
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={errors.whatsapp ? `${whatsappId}-error` : `${whatsappId}-hint`}
                  onChange={(event) => setWhatsapp(event.target.value)}
                />
                <p id={`${whatsappId}-hint`} className="text-xs text-muted">
                  Con lada. Solo para avisarte del acceso.
                </p>
                <FieldError id={`${whatsappId}-error`} message={errors.whatsapp} />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor={carteraId}>
                  Tamaño aproximado de cartera <span className="font-normal text-muted">opcional</span>
                </Label>
                <div className="relative">
                  <select
                    id={carteraId}
                    name="cartera"
                    value={cartera}
                    aria-invalid={Boolean(errors.cartera)}
                    aria-describedby={errors.cartera ? `${carteraId}-error` : undefined}
                    onChange={(event) => setCartera(event.target.value)}
                    className="h-12 w-full appearance-none rounded-lg border border-line bg-white px-3.5 pr-10 text-base text-ink focus-visible:border-cobalt focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cobalt/15 aria-invalid:border-danger"
                  >
                    <option value="">Selecciona un rango</option>
                    {CARTERA_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <FieldError id={`${carteraId}-error`} message={errors.cartera} />
              </div>
            </div>
            <Button type="submit" size="lg" disabled={submitting} className="mt-1 w-full sm:w-auto">
              {submitting ? <Spinner /> : null}
              {submitting ? "Enviando…" : CTA_LABEL}
            </Button>
          </>
        ) : null}
      </div>

      {state.kind === "error" && !errors.email && !errors.nombre && !errors.whatsapp && !errors.cartera && !errors.crm ? (
        <p className="mt-3 text-sm text-danger" role="alert">
          {state.message}
        </p>
      ) : null}
      {state.kind === "error" && (errors.email || errors.nombre || errors.whatsapp || errors.cartera || errors.crm) ? (
        <p className="sr-only" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className={cn("grid gap-2", variant === "full" ? "mt-4" : "mt-3")}>
        <p className="text-sm leading-6 text-muted">
          Solo usamos tus datos para contactarte sobre Orquesta. Sin spam.{" "}
          <a href="/aviso-de-privacidad" className="font-semibold text-cobalt hover:underline">
            Aviso de privacidad
          </a>
          .
        </p>
      </div>
    </form>
  );
}

function Spinner() {
  return (
    <svg className="size-4 animate-spin motion-reduce:animate-none" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
