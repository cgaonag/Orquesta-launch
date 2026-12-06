/**
 * Single configuration point for the Meta Pixel.
 * Set NEXT_PUBLIC_META_PIXEL_ID to the numeric ID from Events Manager.
 * An empty or non-numeric value keeps the pixel out of the page.
 * Next.js inlines this public variable at build time, so a change needs a new deploy.
 */
const rawPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

export const META_PIXEL_ID = /^\d{5,20}$/.test(rawPixelId.trim())
  ? rawPixelId.trim()
  : "";

type MetaPixelFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
};

export function trackMetaLead(): void {
  if (!META_PIXEL_ID || typeof window === "undefined") return;
  const fbq = (window as Window & { fbq?: MetaPixelFn }).fbq;
  if (typeof fbq !== "function") return;
  fbq("track", "Lead");
}
