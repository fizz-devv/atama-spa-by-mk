import type { Metadata } from "next";
import Link from "next/link";
import { Gift, CreditCard, ArrowRight } from "lucide-react";
import { SoinsCatalog } from "@/components/SoinsCatalog";

export const metadata: Metadata = {
  title: "La Carte des Soins & Tarifs",
  description:
    "Découvrez les 27 prestations d'Atama Spa by Mk à Montpellier : Head Spa japonais dès 45 €, Kobido dès 120 €, drainage lymphatique institut & domicile, massage 4 mains, aculifting et intra-buccal.",
  alternates: {
    canonical: "/soins",
  },
};

export default function SoinsPage() {
  return (
    <div className="bg-[#FAF6F0] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* En-tête éditorial sobre */}
        <header className="max-w-3xl pb-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E513A]">
            Tarifs &amp; Prestations · Planity
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#231C18] sm:text-5xl">
            La Carte des Soins
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#695D56] sm:text-base">
            Retrouvez l&apos;ensemble de nos 27 prestations réparties en 9
            univers, de 5 € à 740 €. Chaque fiche précise la durée du soin ainsi
            que la durée totale du créneau réservé (accueil, installation et
            séchage inclus pour le Head Spa).
          </p>
        </header>

        {/* Catalogue filtrable interactif */}
        <SoinsCatalog />

        {/* Bandeau pratique règlement & bons cadeaux */}
        <aside className="mt-12 grid gap-6 rounded-3xl border border-[#E5D9CA] bg-[#F0E8DD] p-6 sm:p-8 md:grid-cols-12 md:items-center">
          <div className="flex items-start gap-3.5 md:col-span-8">
            <CreditCard
              className="mt-0.5 h-5 w-5 shrink-0 text-[#9E513A]"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-editorial text-2xl font-medium text-[#231C18]">
                Réservation &amp; règlement sur place
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#695D56]">
                Réservation 24h/24 sur Planity sans acompte en ligne. Règlement
                sur place par espèces ou virement bancaire. Possibilité de
                paiement en 3 fois pour les cures de drainage lymphatique.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 md:text-right">
            <Link
              href="/bons-cadeaux"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E513A] px-6 py-3 text-xs font-medium uppercase tracking-[0.11em] text-[#FFFDF9] transition-colors hover:bg-[#823F2B]"
            >
              <Gift className="h-4 w-4" aria-hidden="true" />
              Offrir un soin
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
