import "server-only";

import { Resend } from "resend";

import type { Lead } from "@/lib/waitlist";
import { markWelcomeSent } from "@/lib/waitlist-store";

const FROM = "Orquesta <hola@getorquesta.com.mx>";
const REPLY_TO = "hola@getorquesta.com.mx";
const SUBJECT = "Ya estás dentro de Orquesta";

const PARAGRAPHS = [
  "¡Ya estás dentro! Quedaste registrado en la lista de acceso anticipado de Orquesta.",
  "Estamos construyendo Orquesta para quitarle a tu despacho el trabajo manual: portales, comisiones, cobranza y renovaciones. Vamos avanzando a pasos agigantados y te escribiremos en cuanto tu acceso esté listo.",
  "Si quieres contarnos cómo opera hoy tu despacho, responde a este correo. Lo leemos nosotros.",
] as const;

function welcomeGreeting(nombre: string | null | undefined): string {
  const name = nombre?.replace(/\s+/g, " ").trim();
  return name ? `Hola ${name}:` : "Hola:";
}

export function welcomeText(nombre: string | null | undefined): string {
  return [
    welcomeGreeting(nombre),
    "",
    PARAGRAPHS[0],
    "",
    PARAGRAPHS[1],
    "",
    PARAGRAPHS[2],
    "",
    "Carlos, Orquesta",
    REPLY_TO,
  ].join("\n");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function welcomeHtml(nombre: string | null | undefined): string {
  const greeting = escapeHtml(welcomeGreeting(nombre));
  const paragraphs = PARAGRAPHS.map(
    (paragraph) =>
      `<p style="margin:0 0 16px;font-size:16px;line-height:26px;color:#111827;">${paragraph}</p>`,
  ).join("");

  return `<!DOCTYPE html>
<html lang="es-MX">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${SUBJECT}</title>
  </head>
  <body style="margin:0;padding:0;background:#f8fafc;">
    <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;opacity:0;color:transparent;">
      ${PARAGRAPHS[0]}
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-collapse:collapse;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;border-collapse:separate;">
            <tr>
              <td style="height:4px;background:#2563eb;border-radius:16px 16px 0 0;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:28px 32px 8px;font-family:'Plus Jakarta Sans',Inter,ui-sans-serif,system-ui,sans-serif;font-size:20px;line-height:1.2;font-weight:700;letter-spacing:-0.03em;color:#111827;">
                Orquesta
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 32px;font-family:Inter,ui-sans-serif,system-ui,sans-serif;">
                <p style="margin:0 0 16px;font-size:16px;line-height:26px;color:#111827;">${greeting}</p>
                ${paragraphs}
                <p style="margin:8px 0 0;font-size:16px;line-height:26px;color:#334155;">
                  Carlos, Orquesta<br />
                  <a href="mailto:${REPLY_TO}" style="color:#2563eb;text-decoration:none;">${REPLY_TO}</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function recordWelcome(email: string): Promise<void> {
  try {
    await markWelcomeSent(email);
  } catch (error) {
    console.error(
      "[waitlist] could not record welcome email",
      email,
      error instanceof Error ? error.message : error,
    );
  }
}

/** Sends the welcome email. Logs failures and never throws, so signup still succeeds. */
export async function sendWaitlistWelcome(lead: Lead): Promise<void> {
  if (lead.welcomeSentAt) return;

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[waitlist] welcome email skipped: RESEND_API_KEY is not set");
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send(
      {
        from: FROM,
        to: [lead.email],
        replyTo: REPLY_TO,
        subject: SUBJECT,
        text: welcomeText(lead.nombre),
        html: welcomeHtml(lead.nombre),
      },
      {
        idempotencyKey: `waitlist-welcome/${lead.email}`,
        signal: AbortSignal.timeout(8000),
      },
    );

    if (error || !data?.id) {
      console.error(
        "[waitlist] welcome email failed",
        lead.email,
        error?.name ?? "empty_response",
        error?.statusCode ?? "",
        error?.message ?? "Resend returned no email id",
      );
      if (error?.name === "invalid_idempotent_request") {
        await recordWelcome(lead.email);
      }
      return;
    }

    console.info("[waitlist] welcome email sent", data.id);
    await recordWelcome(lead.email);
  } catch (error) {
    console.error(
      "[waitlist] welcome email failed",
      lead.email,
      error instanceof Error ? error.message : error,
    );
  }
}
