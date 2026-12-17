import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, ArrowUpRight } from "lucide-react";
import { SPA_INFO } from "@/data/spa";

export function Footer() {
  return (
    <footer className="border-t border-[#E5D9CA] bg-[#F0E8DD] pb-24 text-[#231C18] md:pb-12">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-editorial text-3xl font-medium tracking-[0.04em] text-[#231C18]">
              Atama
            </p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.24em] text-[#695D56]">
              Spa by Mk · Montpellier
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#695D56]">
              Cabine privative dédiée au Head Spa japonais, au massage facial
              Kobido, au drainage lymphatique et aux rituels sur mesure.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SPA_INFO.planityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#9E513A] px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] text-[#FFFDF9] transition-colors hover:bg-[#823F2B]"
              >
                Planity
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SPA_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Atama Spa by Mk"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-4 py-2 text-xs font-medium text-[#231C18] transition-colors hover:border-[#C98B74]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#9E513A]" aria-hidden="true" />
                {SPA_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#695D56]">
              Coordonnées & Accès
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#231C18]">
              <li>
                <a
                  href={SPA_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[#9E513A]"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9E513A]"
                    aria-hidden="true"
                  />
                  <span>{SPA_INFO.address.full}</span>
                </a>
              </li>
              <li>
                <a
                  href={SPA_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#9E513A]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#9E513A]"
                    aria-hidden="true"
                  />
                  <span>{SPA_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SPA_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#9E513A]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#9E513A]"
                    aria-hidden="true"
                  />
                  <span>{SPA_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#695D56]">
              Horaires & Navigation
            </h2>
            <dl className="mt-4 space-y-2 text-sm">
              {SPA_INFO.hours.map((row) => (
                <div
                  key={row.days}
                  className="flex items-center justify-between border-b border-[#E5D9CA] pb-2"
                >
                  <dt className="text-[#695D56]">{row.days}</dt>
                  <dd className="font-medium text-[#231C18]">{row.time}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#695D56]">
              <Link href="/soins" className="hover:text-[#9E513A]">
                La Carte des Soins
              </Link>
              <Link href="/bons-cadeaux" className="hover:text-[#9E513A]">
                Bons Cadeaux
              </Link>
              <Link href="/acces-contact" className="hover:text-[#9E513A]">
                Le Spa & Accès
              </Link>
              <Link href="/mentions-legales" className="hover:text-[#9E513A]">
                Mentions légales
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E5D9CA] pt-6 text-xs text-[#695D56] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SPA_INFO.name} — {SPA_INFO.address.city}
          </p>
          <p>
            {SPA_INFO.legalName} · SIREN {SPA_INFO.siren}
          </p>
        </div>
      </div>
    </footer>
  );
}
