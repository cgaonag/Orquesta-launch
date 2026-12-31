"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import {
  META_CONSENT_OPEN_EVENT,
  readMetaConsent,
  subscribeMetaConsent,
  writeMetaConsent,
  type MetaConsent,
} from "@/lib/consent";

export function ConsentBanner() {
  const titleId = useId();
  const descriptionId = useId();
  const consent = useSyncExternalStore(subscribeMetaConsent, readMetaConsent, () => null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const visible = consent === null || preferencesOpen;

  useEffect(() => {
    function onOpen() {
      setPreferencesOpen(true);
    }
    window.addEventListener(META_CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(META_CONSENT_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("consent-banner-open", visible);
    return () => document.body.classList.remove("consent-banner-open");
  }, [visible]);

  function choose(next: MetaConsent) {
    const previous = readMetaConsent();
    writeMetaConsent(next);
    setPreferencesOpen(false);
    if (previous === "accepted" && next === "rejected") {
      window.location.reload();
    }
  }

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4">
      <section
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-line bg-white p-4 shadow-[0_18px_50px_-24px_rgba(17,24,39,0.55)] sm:p-5"
      >
        <h2 id={titleId} className="text-base font-semibold tracking-tight text-ink">
          Cookies y medición de anuncios
        </h2>
        <p id={descriptionId} className="mt-2 text-sm leading-6 text-ink-soft">
          El Píxel de Meta se carga solo si lo aceptas. Sirve para medir visitas
          y registros que llegan desde anuncios. Puedes rechazarlo y seguir
          usando el sitio, incluido el formulario. El detalle está en el{" "}
          <a
            href="/aviso-de-privacidad"
            className="font-semibold text-cobalt underline underline-offset-2"
          >
            aviso de privacidad
          </a>
          .
          {consent ? (
            <>
              {" "}
              Tu elección actual:{" "}
              <span className="font-medium text-ink">
                {consent === "accepted" ? "aceptaste" : "rechazaste"}
              </span>
              .
            </>
          ) : null}
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => choose("rejected")}
          >
            Rechazar
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => choose("accepted")}
          >
            Aceptar
          </Button>
        </div>
      </section>
    </div>
  );
}
