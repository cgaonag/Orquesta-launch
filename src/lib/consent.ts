/**
 * Browser storage for the Meta Pixel consent choice.
 * The pixel must not load, and no Meta event may fire, until this is "accepted".
 */

export const META_CONSENT_KEY = "orquesta-meta-consent";
export const META_CONSENT_EVENT = "orquesta:meta-consent";
export const META_CONSENT_OPEN_EVENT = "orquesta:meta-consent-open";

export type MetaConsent = "accepted" | "rejected";

function isMetaConsent(value: string | null): value is MetaConsent {
  return value === "accepted" || value === "rejected";
}

export function readMetaConsent(): MetaConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(META_CONSENT_KEY);
    return isMetaConsent(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function hasMetaConsent(): boolean {
  return readMetaConsent() === "accepted";
}

export function writeMetaConsent(value: MetaConsent): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(META_CONSENT_KEY, value);
  } catch {
    // Private mode can block storage; the in-memory event still updates this visit.
  }
  window.dispatchEvent(new Event(META_CONSENT_EVENT));
}

export function subscribeMetaConsent(onStoreChange: () => void): () => void {
  window.addEventListener(META_CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(META_CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function openMetaConsentPreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(META_CONSENT_OPEN_EVENT));
}
