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

/** Standard Contact event for a WhatsApp click. Does not send Lead. */
export function trackMetaContact(): void {
  if (!META_PIXEL_ID || typeof window === "undefined") return;
  const fbq = (window as Window & { fbq?: MetaPixelFn }).fbq;
  if (typeof fbq !== "function") return;
  fbq("track", "Contact");
}

let demoViewSent = false;

/**
 * Custom event when someone opens /demo. Does not send Lead and does not
 * replace the PageView fired by the base pixel snippet.
 * Returns a cancel function for the retry loop.
 */
export function trackMetaDemoView(): () => void {
  if (!META_PIXEL_ID || typeof window === "undefined" || demoViewSent) return () => {};

  let cancelled = false;
  const started = Date.now();

  const tick = () => {
    if (cancelled || demoViewSent) return;
    const fbq = (window as Window & { fbq?: MetaPixelFn }).fbq;
    if (typeof fbq === "function") {
      demoViewSent = true;
      fbq("trackCustom", "DemoView", {
        content_name: "Demo Orquesta",
        content_category: "product_demo",
      });
      return;
    }
    if (Date.now() - started < 8000) window.setTimeout(tick, 250);
  };

  tick();
  return () => {
    cancelled = true;
  };
}
