"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, Phone } from "lucide-react";
import { SPA_INFO } from "@/data/spa";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/soins", label: "La Carte" },
  { href: "/bons-cadeaux", label: "Bons Cadeaux" },
  { href: "/acces-contact", label: "Le Spa & Accès" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5D9CA]/90 bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex flex-col leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E513A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF6F0]"
          aria-label="Atama Spa by Mk — Accueil"
        >
          <span className="font-editorial text-[28px] font-medium tracking-[0.04em] text-[#231C18] transition-colors group-hover:text-[#9E513A]">
            Atama
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#695D56]">
            Spa by Mk · Montpellier
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm tracking-[0.02em] transition-colors ${
                  isActive
                    ? "font-medium text-[#9E513A]"
                    : "text-[#695D56] hover:text-[#231C18]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#9E513A]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={SPA_INFO.phoneHref}
            className="text-xs font-medium tracking-[0.03em] text-[#695D56] transition-colors hover:text-[#231C18]"
          >
            {SPA_INFO.phoneDisplay}
          </a>
          <a
            href={SPA_INFO.planityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#9E513A] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#FFFDF9] transition-colors hover:bg-[#823F2B]"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Réserver
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5D9CA] bg-[#FFFDF9] text-[#231C18] transition-colors hover:border-[#C98B74] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#E5D9CA] bg-[#FAF6F0] px-5 pt-4 pb-6 md:hidden"
        >
          <nav
            aria-label="Navigation mobile"
            className="flex flex-col divide-y divide-[#E5D9CA]/70"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3.5 text-base ${
                    isActive
                      ? "font-medium text-[#9E513A]"
                      : "text-[#231C18]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href={SPA_INFO.planityUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E513A] px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#FFFDF9] transition-colors hover:bg-[#823F2B]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Réserver sur Planity
            </a>
            <a
              href={SPA_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-5 py-3 text-sm font-medium text-[#231C18]"
            >
              <Phone className="h-4 w-4 text-[#9E513A]" aria-hidden="true" />
              {SPA_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
