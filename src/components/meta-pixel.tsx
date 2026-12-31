"use client";

import { useEffect, useSyncExternalStore } from "react";

import { readMetaConsent, subscribeMetaConsent } from "@/lib/consent";
import { META_PIXEL_ID } from "@/lib/meta-pixel";

const SCRIPT_ID = "meta-pixel";

function loadMetaPixel(pixelId: string) {
  if (typeof window === "undefined" || window.document.getElementById(SCRIPT_ID)) return;

  const bootstrap = document.createElement("script");
  bootstrap.id = SCRIPT_ID;
  bootstrap.textContent = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId}');
fbq('track', 'PageView');`;
  document.head.appendChild(bootstrap);
}

/**
 * Loads the Meta Pixel only after the visitor accepts it.
 * Before that choice, this component renders nothing and requests no Meta URL.
 */
export function MetaPixel() {
  const consent = useSyncExternalStore(subscribeMetaConsent, readMetaConsent, () => null);

  useEffect(() => {
    if (consent !== "accepted" || !META_PIXEL_ID) return;
    loadMetaPixel(META_PIXEL_ID);
  }, [consent]);

  return null;
}
