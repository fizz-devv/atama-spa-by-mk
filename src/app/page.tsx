import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Gift,
  MapPin,
  Phone,
  Star,
  Clock,
} from "lucide-react";
import { SPA_IMAGES, SPA_INFO, VERIFIED_REVIEWS } from "@/data/spa";

export const metadata: Metadata = {
  title: "Atama Spa by Mk — Head Spa japonais, Kobido & Drainage à Montpellier",
  description:
    "Cabine privative à Montpellier : Head Spa japonais dès 45 €, massage facial Kobido dès 120 €, drainage lymphatique institut et domicile, massage 4 mains et bons cadeaux.",
  alternates: {
    canonical: "/",
  },
};

const SIGNATURE_WORLDS = [
  {
    id: "head-spa",
    title: "Head Spa japonais",
    priceFrom: "Dès 45 €",
    summary:
      "4 rituels de 30 min à 1h30 sous l'arceau d'eau et le dôme vapeur, séchage et infusion inclus.",
    image: SPA_IMAGES.headSpaBed,
  },
  {
    id: "kobido",
    title: "Massage facial Kobido",
    priceFrom: "Dès 120 €",
    summary:
      "Lifting naturel japonais aux Oshiboris et Gua Sha, en séance de 50 min, 1h15 ou forfait 3 séances.",
    image: SPA_IMAGES.counterTerracotta,
  },
  {
    id: "drainage-institut",
    title: "Drainage lymphatique",
    priceFrom: "Institut & domicile",
    summary:
      "Ventre + jambes, corps entier, cure de 6 séances (3x possible) et séance grossesse dès le 4e mois.",
    image: SPA_IMAGES.menuEasel,
  },
  {
    id: "rituels-signature",
    title: "Rituels signature & 4 mains",
    priceFrom: "Dès 110 €",
    summary:
      "Alliances sur mesure Head Spa, Kobido, drainage, aculifting et soin synchronisé à 4 mains.",
    image: SPA_IMAGES.teaCorner,
  },
] as const;

export default function HomePage() {
  const homeReviews = VERIFIED_REVIEWS.slice(0, 3);

  return (
    <div className="bg-[#FAF6F0]">
      {/* Bloc 1 — Hero éditorial lumineux */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 md:pt-16 md:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-3.5 py-1.5 text-xs text-[#695D56]">
              <Star
                className="h-3.5 w-3.5 fill-[#B48D6C] text-[#B48D6C]"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[#231C18]">
                  {SPA_INFO.ratings.googleScore} / 5
                </strong>{" "}
                · {SPA_INFO.ratings.googleCount} avis Google ·{" "}
                {SPA_INFO.ratings.planityCount} avis Planity
              </span>
            </div>

            <h1 className="mt-6 font-editorial text-4xl leading-[1.08] font-medium tracking-[-0.01em] text-[#231C18] sm:text-5xl lg:text-[56px]">
              Head Spa japonais &amp; soins d&apos;exception au cœur de
              Montpellier.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#695D56]">
              Dans une cabine privative apaisante, Morgane et Kheira vous
              accueillent pour un Head Spa japonais, un massage facial Kobido,
              un drainage lymphatique ou un rituel signature sur mesure.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={SPA_INFO.planityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E513A] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-[#FFFDF9] transition-colors hover:bg-[#823F2B]"
              >
                Réserver sur Planity
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/bons-cadeaux"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-[#231C18] transition-colors hover:border-[#C98B74] hover:text-[#9E513A]"
              >
                <Gift className="h-4 w-4 text-[#9E513A]" aria-hidden="true" />
                Offrir un bon cadeau
              </Link>
            </div>

            <p className="mt-6 text-xs tracking-[0.02em] text-[#695D56]">
              Réservation en ligne 24h/24 · Paiement sur place sans acompte ·{" "}
              {SPA_INFO.address.street}, {SPA_INFO.address.city}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] border border-[#E5D9CA] bg-[#F0E8DD] p-2.5 sm:p-3">
              <div className="relative aspect-[16/11] overflow-hidden rounded-[22px]">
                <Image
                  src={SPA_IMAGES.cabinPanorama.src}
                  alt={SPA_IMAGES.cabinPanorama.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-[#695D56]">
                <span>Cabine privatisée · Tisanerie &amp; séchage inclus</span>
                <span className="font-medium text-[#231C18]">
                  Lun–Ven 9h–20h · Sam 9h–19h
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Les 4 pôles phares avec vraies photos HD */}
      <section className="border-y border-[#E5D9CA] bg-[#F0E8DD]/65 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E513A]">
                La Carte des Soins
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#231C18] sm:text-4xl">
                Quatre univers de soin en cabine privative
              </h2>
            </div>
            <Link
              href="/soins"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#9E513A] transition-colors hover:text-[#823F2B]"
            >
              Voir les 27 prestations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SIGNATURE_WORLDS.map((world) => (
              <Link
                key={world.id}
                href={`/soins#${world.id}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] transition-colors hover:border-[#C98B74]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F0E8DD]">
                  <Image
                    src={world.image.src}
                    alt={world.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#9E513A]">
                      {world.priceFrom}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#231C18] transition-colors group-hover:text-[#9E513A]">
                      {world.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#695D56]">
                      {world.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#231C18] group-hover:text-[#9E513A]">
                    Découvrir les tarifs
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Parenthèse privative, Avis vérifiés & Infos pratiques rapides */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E513A]">
              Parenthèse privative &amp; Avis vérifiés
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-[#231C18] sm:text-4xl">
              Accueillies par Morgane &amp; Kheira
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#695D56]">
              Chaque rendez-vous se déroule dans une atmosphère calme et
              chaleureuse, avec séchage des cheveux et infusion inclus lors de
              nos rituels Head Spa.
            </p>
          </div>
          <Link
            href="/acces-contact"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#9E513A] transition-colors hover:text-[#823F2B]"
          >
            Découvrir le spa &amp; l&apos;accès
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {homeReviews.map((review) => (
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

        {/* Bandeau infos pratiques rapide */}
        <div className="mt-10 flex flex-col gap-6 rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9E513A]">
              Nous trouver à Montpellier
            </p>
            <p className="font-editorial text-2xl font-medium text-[#231C18]">
              {SPA_INFO.address.street}
            </p>
            <p className="text-sm text-[#695D56]">
              {SPA_INFO.address.postalCode} {SPA_INFO.address.city} ·
              Stationnement dans les rues adjacentes
            </p>
          </div>

          <div className="flex shrink-0 items-start gap-2.5 text-sm text-[#695D56]">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-[#9E513A]"
              aria-hidden="true"
            />
            <div className="whitespace-nowrap">
              <p className="font-medium text-[#231C18]">
                Lun–Ven : 09h00 – 20h00
              </p>
              <p>Sam : 09h00 – 19h00 · Dim : Fermé</p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            <a
              href={SPA_INFO.phoneHref}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FAF6F0] px-5 py-3 text-xs font-medium whitespace-nowrap text-[#231C18] transition-colors hover:border-[#C98B74]"
            >
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-[#9E513A]"
                aria-hidden="true"
              />
              {SPA_INFO.phoneDisplay}
            </a>
            <a
              href={SPA_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#231C18] px-5 py-3 text-xs font-medium uppercase tracking-[0.1em] whitespace-nowrap text-[#FFFDF9] transition-colors hover:bg-[#9E513A]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
