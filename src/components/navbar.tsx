"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { CTA_LABEL } from "@/lib/site";
import { cn } from "@/lib/utils";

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

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href={onHome ? "#inicio" : "/#inicio"} className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2" onClick={() => setOpen(false)}>
          <Logo className="h-6 sm:h-8" />
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label="Secciones">
          {LINKS.map((link) => {
            const className = "text-sm font-medium text-ink-soft transition-colors hover:text-ink";
            if (link.route) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={className}
                >
                  {link.label}
                </Link>
              );
            }
            return (
              <a key={link.href} href={hrefFor(link, onHome)} className={className}>
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={onHome ? "#acceso-anticipado" : "/#acceso-anticipado"}>{CTA_LABEL}</a>
          </Button>
          <Button asChild size="sm" className="h-8 px-2 text-[11px] tracking-tight sm:hidden">
            <a href={onHome ? "#acceso-anticipado" : "/#acceso-anticipado"} onClick={() => setOpen(false)}>
              {CTA_LABEL}
            </a>
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg text-ink hover:bg-ice focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        className={cn("border-t border-line bg-white lg:hidden", open ? "block" : "hidden")}
      >
        <nav className="mx-auto flex max-w-6xl flex-col px-5 py-3" aria-label="Secciones">
          {LINKS.map((link) => {
            const className = "rounded-lg px-2 py-3 text-base font-medium text-ink hover:bg-ice";
            if (link.route) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={className}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            }
            return (
              <a
                key={link.href}
                href={hrefFor(link, onHome)}
                className={className}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
