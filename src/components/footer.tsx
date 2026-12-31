"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ConsentPreferencesButton } from "@/components/consent-preferences-button";
import { Logo } from "@/components/logo";

const LINKS: { href: string; label: string; route?: boolean }[] = [
  { href: "#que-resuelve", label: "Qué resuelve" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "/demo", label: "Demo", route: true },
  { href: "/lo-que-viene", label: "Lo que viene", route: true },
  { href: "#acceso-anticipado", label: "Acceso anticipado" },
];

function hrefFor(link: (typeof LINKS)[number], onHome: boolean) {
  if (link.route) return link.href;
  return onHome ? link.href : `/${link.href}`;
}

export function Footer() {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-md">
            <Logo variant="dark" className="h-8" />
            <p className="mt-5 text-base font-medium text-white">
              Tú vendes. Orquesta opera tu cartera.
            </p>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              El centro de mando de tu despacho de seguros.
            </p>
          </div>
          <div className="flex flex-col gap-6 sm:items-end">
            <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Pie de página">
              {LINKS.map((link) =>
                link.route ? (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="text-sm text-[#CBD5E1] hover:text-white"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={hrefFor(link, onHome)}
                    className="text-sm text-[#CBD5E1] hover:text-white"
                  >
                    {link.label}
                  </a>
                ),
              )}
              <a
                href={onHome ? "#preguntas" : "/#preguntas"}
                className="text-sm text-[#CBD5E1] hover:text-white"
              >
                Preguntas
              </a>
              <a
                href="/aviso-de-privacidad"
                aria-current={pathname === "/aviso-de-privacidad" ? "page" : undefined}
                className="text-sm text-[#CBD5E1] hover:text-white"
              >
                Aviso de privacidad
              </a>
              <a
                href="https://app.getorquesta.com.mx/privacidad"
                className="text-sm text-[#CBD5E1] hover:text-white"
              >
                Aviso para usuarios de la app
              </a>
              <ConsentPreferencesButton />
            </nav>
            <p className="text-sm text-[#CBD5E1] sm:text-right">
              <a className="font-medium text-white hover:underline" href="mailto:hola@getorquesta.com.mx">
                hola@getorquesta.com.mx
              </a>
              <span className="mt-1 block">Ciudad de México</span>
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-xs leading-5 text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Orquesta. Todos los derechos reservados.</p>
          <p>Las cifras del tablero y del demo son datos de ejemplo.</p>
        </div>
      </div>
    </footer>
  );
}
