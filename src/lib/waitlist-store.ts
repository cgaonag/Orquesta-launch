import "server-only";

import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  carteraLabel,
  type Lead,
  type WaitlistInput,
  type WaitlistStatus,
} from "@/lib/waitlist";

export type PersistResult = {
  status: WaitlistStatus;
  lead: Lead;
};

let queue: Promise<unknown> = Promise.resolve();
let storePath: string | null = null;

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function resolveStorePath(): Promise<string> {
  if (storePath) return storePath;

  const preferredDir = path.join(process.cwd(), "data");
  const preferred = path.join(preferredDir, "waitlist.ndjson");
  try {
    await fs.mkdir(preferredDir, { recursive: true });
    const probe = path.join(preferredDir, ".write-probe");
    await fs.writeFile(probe, "ok");
    await fs.unlink(probe);
    storePath = preferred;
    return preferred;
  } catch (error) {
    console.warn(
      "[waitlist] local data directory is not writable, using tmp",
      error instanceof Error ? error.message : error,
    );
    storePath = path.join(os.tmpdir(), "orquesta-waitlist.ndjson");
    return storePath;
  }
}

async function readLeads(file: string): Promise<Lead[]> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return raw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => JSON.parse(line) as Lead);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeLeads(file: string, leads: Lead[]) {
  const body = leads.map((lead) => JSON.stringify(lead)).join("\n");
  const tmp = `${file}.tmp`;
  await fs.writeFile(tmp, body ? `${body}\n` : "", "utf8");
  await fs.rename(tmp, file);
}

function mergeLead(existing: Lead, incoming: WaitlistInput, now: string): {
  lead: Lead;
  changed: boolean;
} {
  const next: Lead = { ...existing, source: incoming.source, updatedAt: now };
  let changed = false;

  if (incoming.nombre && incoming.nombre !== existing.nombre) {
    next.nombre = incoming.nombre;
    changed = true;
  }
  if (incoming.whatsapp && incoming.whatsapp !== existing.whatsapp) {
    next.whatsapp = incoming.whatsapp;
    changed = true;
  }
  if (incoming.cartera && incoming.cartera !== existing.cartera) {
    next.cartera = incoming.cartera;
    changed = true;
  }
  if (incoming.crm && incoming.crm !== existing.crm) {
    next.crm = incoming.crm;
    changed = true;
  }

  return changed ? { lead: next, changed: true } : { lead: existing, changed: false };
}

export function persistLead(input: WaitlistInput): Promise<PersistResult> {
  return enqueue(async () => {
    const file = await resolveStorePath();
    const leads = await readLeads(file);
    const now = new Date().toISOString();
    const index = leads.findIndex((lead) => lead.email === input.email);

    if (index === -1) {
      const lead: Lead = {
        ...input,
        id: randomUUID(),
        createdAt: now,
        updatedAt: now,
      };
      leads.push(lead);
      await writeLeads(file, leads);
      return { status: "created", lead };
    }

    const merged = mergeLead(leads[index], input, now);
    if (!merged.changed) {
      return { status: "duplicate", lead: leads[index] };
    }

    leads[index] = merged.lead;
    await writeLeads(file, leads);
    return { status: "updated", lead: merged.lead };
  });
}

export function markWelcomeSent(email: string): Promise<void> {
  return enqueue(async () => {
    const file = await resolveStorePath();
    const leads = await readLeads(file);
    const index = leads.findIndex((lead) => lead.email === email);
    const current = index === -1 ? undefined : leads[index];
    if (!current || current.welcomeSentAt) return;

    leads[index] = {
      ...current,
      welcomeSentAt: new Date().toISOString(),
    };
    await writeLeads(file, leads);
  });
}

async function postJson(url: string, payload: unknown): Promise<boolean> {
  const body = JSON.stringify(payload);
  const headers = { "Content-Type": "application/json" };
  const signal = AbortSignal.timeout(8000);

  try {
    // Apps Script answers /exec with a 302. Following that redirect turns the
    // POST into a GET and drops the body, so the sheet never receives the lead.
    let current = url;
    let response: Response | null = null;

    for (let hop = 0; hop < 5; hop += 1) {
      response = await fetch(current, {
        method: "POST",
        headers,
        body,
        signal,
        redirect: "manual",
      });

      if (response.status < 300 || response.status >= 400) break;

      const location = response.headers.get("location");
      if (!location) {
        console.error(
          "[waitlist] webhook redirect missing location",
          response.status,
        );
        return false;
      }
      current = new URL(location, current).href;
    }

    if (!response?.ok) {
      const detail = response ? await response.text().catch(() => "") : "";
      console.error(
        "[waitlist] webhook failed",
        response?.status ?? 0,
        detail.slice(0, 300),
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error(
      "[waitlist] webhook failed",
      error instanceof Error ? error.message : error,
    );
    return false;
  }
}

export async function forwardLead(result: PersistResult): Promise<void> {
  if (result.status === "duplicate") return;

  const webhook = process.env.WAITLIST_WEBHOOK_URL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notify = process.env.WAITLIST_NOTIFY_EMAIL?.trim();
  const payload = {
    event: "waitlist.signup",
    status: result.status,
    lead: {
      ...result.lead,
      carteraLabel: carteraLabel(result.lead.cartera),
    },
  };

  if (webhook) {
    await postJson(webhook, payload);
  }

  if (resendKey && notify) {
    const from =
      process.env.WAITLIST_FROM_EMAIL?.trim() ||
      "Orquesta <onboarding@resend.dev>";
    const lead = result.lead;
    const text = [
      result.status === "updated"
        ? "Se actualizó un registro de la lista de espera."
        : "Nuevo registro en la lista de espera.",
      "",
      `Nombre: ${lead.nombre ?? "—"}`,
      `Correo: ${lead.email}`,
      `WhatsApp: ${lead.whatsapp ?? "—"}`,
      `CRM: ${lead.crm ?? "—"}`,
      `Cartera: ${carteraLabel(lead.cartera) || "—"}`,
      `Origen: ${lead.source}`,
      `Fecha: ${lead.updatedAt}`,
    ].join("\n");

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [notify],
          subject: `Lista de espera Orquesta: ${lead.email}`,
          text,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        console.error("[waitlist] resend failed", response.status, detail.slice(0, 300));
      }
    } catch (error) {
      console.error(
        "[waitlist] resend failed",
        error instanceof Error ? error.message : error,
      );
    }
  }
}

export async function forwardUnstoredLead(input: WaitlistInput): Promise<boolean> {
  const webhook = process.env.WAITLIST_WEBHOOK_URL?.trim();
  if (!webhook) return false;
  const now = new Date().toISOString();
  return postJson(webhook, {
    event: "waitlist.signup",
    status: "created",
    lead: {
      ...input,
      carteraLabel: carteraLabel(input.cartera),
      id: null,
      createdAt: now,
      updatedAt: now,
      storedLocally: false,
    },
  });
}
