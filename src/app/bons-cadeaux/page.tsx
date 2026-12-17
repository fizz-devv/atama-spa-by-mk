import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, Instagram, Info } from "lucide-react";
import { GiftVoucherAssistant } from "@/components/GiftVoucherAssistant";
import { SPA_IMAGES, SPA_INFO } from "@/data/spa";

export const metadata: Metadata = {
  title: "Bons Cadeaux — Offrir un Head Spa ou un Massage à Montpellier",
  description:
    "Offrez une parenthèse privative chez Atama Spa by Mk à Montpellier : bon cadeau montant libre ou soin spécifique, remis sur place ou envoyé en bon imprimable PDF par e-mail.",
  alternates: {
    canonical: "/bons-cadeaux",
  },
};

const STEPS = [
  {
    number: "01",
    title: "Choisissez la formule",
    text: "Optez pour un montant libre (le bénéficiaire choisit son soin) ou un soin spécifique parmi notre carte (Head Spa, Kobido, drainage ou rituel signature).",
  },
  {
    number: "02",
    title: "Commandez en direct",
    text: "Contactez-nous par téléphone (09 82 73 30 24), par e-mail (atama.spabymk@gmail.com) ou en message privé sur Instagram (@Atama_Spa_MK).",
  },
  {
    number: "03",
    title: "Remise au spa ou bon PDF",
    text: "Récupérez votre bon sur place (espèces, chèque ou virement) ou recevez-le en bon imprimable PDF par e-mail à réception du virement bancaire.",
  },
] as const;

export default function BonsCadeauxPage() {
  return (
    <div className="bg-[#FAF6F0] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Bloc 1 — Présentation éditoriale & duo photos réelles */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E513A]">
              Cartes &amp; Bons Cadeaux
            </p>
            <h1 className="mt-2 font-editorial text-4xl leading-[1.1] font-medium text-[#231C18] sm:text-5xl">
              Offrir une parenthèse privative à Montpellier
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#695D56] sm:text-base">
              Faites découvrir un moment de calme dans notre cabine cocooning
              privatisée. Nos bons cadeaux sont disponibles en{" "}
              <strong className="font-medium text-[#231C18]">
                montant libre
              </strong>{" "}
              ou pour un{" "}
              <strong className="font-medium text-[#231C18]">
                soin spécifique
              </strong>{" "}
              (Head Spa japonais, massage du visage ou du corps).
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={SPA_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#9E513A] px-5 py-2.5 text-xs font-medium whitespace-nowrap text-[#FFFDF9] transition-colors hover:bg-[#823F2B]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {SPA_INFO.phoneDisplay}
              </a>
              <a
                href={SPA_INFO.emailHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-5 py-2.5 text-xs font-medium text-[#231C18] transition-colors hover:border-[#C98B74]"
              >
                <Mail className="h-3.5 w-3.5 text-[#9E513A]" aria-hidden="true" />
                {SPA_INFO.email}
              </a>
              <a
                href={SPA_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E5D9CA] bg-[#FFFDF9] px-5 py-2.5 text-xs font-medium whitespace-nowrap text-[#231C18] transition-colors hover:border-[#C98B74]"
              >
                <Instagram
                  className="h-3.5 w-3.5 text-[#9E513A]"
                  aria-hidden="true"
                />
                {SPA_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#E5D9CA] bg-[#F0E8DD]">
              <Image
                src={SPA_IMAGES.menuEasel.src}
                alt={SPA_IMAGES.menuEasel.alt}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 29vw"
                className="object-cover object-center"
              />
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#E5D9CA] bg-[#F0E8DD]">
              <Image
                src={SPA_IMAGES.logoWall.src}
                alt={SPA_IMAGES.logoWall.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 29vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Bloc 2 — Procédure vérifiée en 3 étapes */}
        <section className="mt-14">
          <div className="grid gap-5 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6"
              >
                <span className="font-editorial text-3xl font-medium text-[#B48D6C]">
                  {step.number}
                </span>
                <h2 className="mt-2 font-editorial text-2xl font-medium text-[#231C18]">
                  {step.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#695D56]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 inline-flex items-center gap-2 text-xs text-[#695D56]">
            <Info
              className="h-4 w-4 shrink-0 text-[#9E513A]"
              aria-hidden="true"
            />
            Les bons cadeaux expirés ne sont pas acceptés.
          </p>
        </section>

        {/* Bloc 3 — Assistant de préparation de demande */}
        <section className="mt-12">
          <GiftVoucherAssistant />
        </section>
      </div>
    </div>
  );
}
