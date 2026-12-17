import type { Metadata } from "next";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Mail,
  Instagram,
  Calendar,
  Star,
  Clock,
  Car,
  DoorOpen,
} from "lucide-react";
import { SPA_IMAGES, SPA_INFO, VERIFIED_REVIEWS } from "@/data/spa";

export const metadata: Metadata = {
  title: "Le Spa, L'équipe & Accès — Montpellier",
  description:
    "Découvrez Atama Spa by Mk à Montpellier : Morgane et Kheira, adresse au 6 Avenue de l'École d'Agriculture Gabriel Buchet, horaires, accès, stationnement et contact direct.",
  alternates: {
    canonical: "/acces-contact",
  },
};

export default function AccesContactPage() {
  const secondaryReviews = VERIFIED_REVIEWS.slice(3, 6);

  return (
    <div className="bg-[#FAF6F0] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Bloc 1 — Le Spa & L'équipe */}
        <section>
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E513A]">
              Le Spa &amp; L&apos;équipe
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-medium text-[#231C18] sm:text-5xl">
              Morgane &amp; Kheira, votre cabine privative à Montpellier
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#695D56] sm:text-base">
              Installé au 6 Avenue de l&apos;École d&apos;Agriculture Gabriel
              Buchet, Atama Spa by Mk vous accueille dans un cadre chaleureux et
              apaisant dédié au Head Spa japonais, au Kobido, au drainage
              lymphatique et aux soins visage.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9]">
              <div className="relative aspect-[16/10] bg-[#F0E8DD]">
                <Image
                  src={SPA_IMAGES.counterTerracotta.src}
                  alt={SPA_IMAGES.counterTerracotta.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="font-editorial text-2xl font-medium text-[#231C18]">
                  Deux praticiennes attentives &amp; produits sélectionnés
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#695D56]">
                  {SPA_INFO.products.map((product) => (
                    <li key={product.brand}>
                      <strong className="font-medium text-[#231C18]">
                        {product.brand}
                      </strong>{" "}
                      — {product.usage}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9]">
              <div className="relative aspect-[16/10] bg-[#F0E8DD]">
                <Image
                  src={SPA_IMAGES.teaCorner.src}
                  alt={SPA_IMAGES.teaCorner.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="font-editorial text-2xl font-medium text-[#231C18]">
                  Noté {SPA_INFO.ratings.planityScore} / 5 sur Planity &amp;
                  Google
                </h2>
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                  {SPA_INFO.ratings.planityBreakdown.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#E5D9CA] bg-[#FAF6F0] px-2.5 py-2 sm:px-3"
                    >
                      <span className="min-w-0 leading-snug text-[#695D56]">
                        {item.label}
                      </span>
                      <span className="shrink-0 font-semibold whitespace-nowrap text-[#231C18]">
                        {item.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3 autres avis récents vérifiés Planity */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {secondaryReviews.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#695D56]">
                    <span className="inline-flex items-center gap-1 font-medium text-[#231C18]">
                      <Star
                        className="h-3.5 w-3.5 fill-[#B48D6C] text-[#B48D6C]"
                        aria-hidden="true"
                      />
                      {review.rating}
                    </span>
                    <span>{review.date}</span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#231C18]">
                    « {review.quote} »
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-[#E5D9CA]/80 pt-3.5 text-xs">
                  <span className="block font-medium text-[#231C18]">
                    {review.authorLabel}
                  </span>
                  <span className="mt-0.5 block text-[#695D56]">
                    Soin : {review.service}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Bloc 2 — Accès, Horaires & Contact */}
        <section className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E513A]">
              Accès &amp; Contact direct
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-[#231C18]">
              {SPA_INFO.address.street}
            </h2>
            <p className="mt-1 text-sm text-[#695D56]">
              {SPA_INFO.address.postalCode} {SPA_INFO.address.city}
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl bg-[#FAF6F0] p-4">
                <DoorOpen
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9E513A]"
                  aria-hidden="true"
                />
                <div className="text-sm leading-relaxed text-[#231C18]">
                  <p className="font-medium">Entrée &amp; accueil</p>
                  <p className="mt-1 text-[#695D56]">{SPA_INFO.accessNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-[#FAF6F0] p-4">
                <Car
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9E513A]"
                  aria-hidden="true"
                />
                <div className="text-sm leading-relaxed text-[#231C18]">
                  <p className="font-medium">Stationnement</p>
                  <p className="mt-1 text-[#695D56]">{SPA_INFO.parkingNote}</p>
                </div>
              </div>
            </div>

            {/* Boutons d'action mobile & desktop soignés */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a
                href={SPA_INFO.planityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E513A] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.11em] text-[#FFFDF9] transition-colors hover:bg-[#823F2B] sm:col-span-2"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Réserver sur Planity
              </a>

              <a
                href={SPA_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FAF6F0] px-5 py-3 text-xs font-medium text-[#231C18] transition-colors hover:border-[#C98B74]"
              >
                <Phone className="h-4 w-4 text-[#9E513A]" aria-hidden="true" />
                Appeler · {SPA_INFO.phoneDisplay}
              </a>

              <a
                href={SPA_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#231C18] px-5 py-3 text-xs font-medium text-[#FFFDF9] transition-colors hover:bg-[#9E513A]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Itinéraire Google Maps
              </a>

              <a
                href={SPA_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-5 py-3 text-xs font-medium text-[#231C18] transition-colors hover:border-[#C98B74]"
              >
                <Mail className="h-4 w-4 text-[#9E513A]" aria-hidden="true" />
                {SPA_INFO.email}
              </a>

              <a
                href={SPA_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-5 py-3 text-xs font-medium text-[#231C18] transition-colors hover:border-[#C98B74]"
              >
                <Instagram
                  className="h-4 w-4 text-[#9E513A]"
                  aria-hidden="true"
                />
                Instagram {SPA_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#E5D9CA] bg-[#F0E8DD] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9E513A]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Horaires d&apos;ouverture
              </div>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#231C18]">
                Sur rendez-vous
              </h2>

              <dl className="mt-6 divide-y divide-[#E5D9CA] text-sm">
                {SPA_INFO.hoursByDay.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between py-3"
                  >
                    <dt className="text-[#695D56]">{row.day}</dt>
                    <dd
                      className={`font-medium ${
                        row.hours === "Fermé"
                          ? "text-[#695D56]"
                          : "text-[#231C18]"
                      }`}
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 rounded-2xl border border-[#E5D9CA] bg-[#FFFDF9] p-4 text-xs leading-relaxed text-[#695D56]">
              <p className="font-medium text-[#231C18]">
                Drainage lymphatique à domicile
              </p>
              <p className="mt-1">
                Déplacement assuré par Morgane dans un rayon de 5 km autour de
                l&apos;institut à Montpellier.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
