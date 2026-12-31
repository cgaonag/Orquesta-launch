"use client";

import { useEffect, useSyncExternalStore } from "react";

import { readMetaConsent, subscribeMetaConsent } from "@/lib/consent";
import { trackMetaViewContent } from "@/lib/meta-pixel";

export function VisionPixel() {
  const consent = useSyncExternalStore(subscribeMetaConsent, readMetaConsent, () => null);

  useEffect(() => {
    if (consent !== "accepted") return;
    return trackMetaViewContent();
  }, [consent]);

  return null;
}
