/**
 * Single configuration point for the Meta Pixel.
 * NEXT_PUBLIC_META_PIXEL_ID overrides the default when it is a numeric ID.
 * Next.js inlines that public variable at build time, so a change needs a new deploy.
 */
const DEFAULT_META_PIXEL_ID = "1153631647429153";

const configuredPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

export const META_PIXEL_ID = /^\d{5,20}$/.test(configuredPixelId.trim())
  ? configuredPixelId.trim()
  : DEFAULT_META_PIXEL_ID;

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
