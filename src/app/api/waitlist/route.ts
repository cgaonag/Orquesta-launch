import { NextResponse } from "next/server";

import { validateWaitlist, waitlistMessage } from "@/lib/waitlist";
import { forwardLead, forwardUnstoredLead, persistLead } from "@/lib/waitlist-store";
import { sendWaitlistWelcome } from "@/lib/waitlist-welcome";

const hits = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < 10 * 60 * 1000);
  if (recent.length >= 20) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

async function clientIp(request: Request): Promise<string> {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "local";
  return request.headers.get("x-real-ip") || "local";
}

export async function POST(request: Request) {
  if (tooMany(await clientIp(request))) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Recibimos varios intentos desde esta red. Espera unos minutos y vuelve a intentar.",
      },
      { status: 429 },
    );
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > 10_000) {
      return NextResponse.json(
        { ok: false, message: "El formulario viene demasiado largo." },
        { status: 400 },
      );
    }
    raw = text ? JSON.parse(text) : null;
  } catch {
    return NextResponse.json(
      { ok: false, message: "No pudimos leer el formulario. Intenta de nuevo." },
      { status: 400 },
    );
  }

  const parsed = validateWaitlist(raw);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, message: parsed.message, errors: parsed.errors },
      { status: 400 },
    );
  }

  if (parsed.honeypot) {
    return NextResponse.json({
      ok: true,
      status: "created",
      message: "Listo. Te escribimos cuando el acceso anticipado esté listo.",
    });
  }

  try {
    const result = await persistLead(parsed.value);
    await forwardLead(result);
    await sendWaitlistWelcome(result.lead);
    return NextResponse.json({
      ok: true,
      status: result.status,
      message: waitlistMessage(result.status, result.lead),
    });
  } catch (error) {
    console.error(
      "[waitlist] could not store lead",
      error instanceof Error ? error.message : error,
    );
    const forwarded = await forwardUnstoredLead(parsed.value);
    if (forwarded) {
      return NextResponse.json({
        ok: true,
        status: "created",
        message: waitlistMessage("created", parsed.value),
      });
    }
    return NextResponse.json(
      {
        ok: false,
        message: "No pudimos guardar tu registro. Intenta de nuevo en un momento.",
      },
      { status: 500 },
    );
  }
}
