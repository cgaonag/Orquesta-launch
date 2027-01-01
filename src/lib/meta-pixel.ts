import { hasMetaConsent } from "@/lib/consent";

/**
 * Single configuration point for the Meta Pixel.
 * NEXT_PUBLIC_META_PIXEL_ID overrides the default when it is a numeric ID.
 * Next.js inlines that public variable at build time, so a change needs a new deploy.
 * The pixel itself loads only after the visitor accepts it.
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

function getFbq(): MetaPixelFn | null {
  if (!META_PIXEL_ID || typeof window === "undefined" || !hasMetaConsent()) return null;
  const fbq = (window as Window & { fbq?: MetaPixelFn }).fbq;
  return typeof fbq === "function" ? fbq : null;
}

export function trackMetaLead(): void {
  const fbq = getFbq();
  if (!fbq) return;
  fbq("track", "Lead");
}

/** Standard Contact event for a WhatsApp click. Does not send Lead. */
export function trackMetaContact(): void {
  const fbq = getFbq();
  if (!fbq) return;
  fbq("track", "Contact");
}

let visionViewSent = false;

/**
 * Standard ViewContent when someone opens the product-vision page.
 * Does not send Lead.
 */
export function trackMetaViewContent(): () => void {
  if (!META_PIXEL_ID || typeof window === "undefined" || !hasMetaConsent() || visionViewSent) {
    return () => {};
  }

  let cancelled = false;
  const started = Date.now();

  const tick = () => {
    if (cancelled || visionViewSent) return;
    const fbq = getFbq();
    if (fbq) {
      visionViewSent = true;
      fbq("track", "ViewContent", {
        content_name: "Lo que viene",
        content_category: "product_vision",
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

let demoViewSent = false;

/**
 * Custom event when someone opens /demo. Does not send Lead and does not
 * replace the PageView fired by the base pixel snippet.
 * Returns a cancel function for the retry loop.
 */
export function trackMetaDemoView(): () => void {
  if (!META_PIXEL_ID || typeof window === "undefined" || !hasMetaConsent() || demoViewSent) {
    return () => {};
  }

  let cancelled = false;
  const started = Date.now();

  const tick = () => {
    if (cancelled || demoViewSent) return;
    const fbq = getFbq();
    if (fbq) {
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
