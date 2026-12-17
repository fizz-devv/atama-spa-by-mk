import type { Metadata } from "next";
import { SPA_INFO } from "@/data/spa";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales d'Atama Spa by Mk (ATAMA SPA BY MK SAS, SIREN 932 885 767, Montpellier).",
  alternates: {
    canonical: "/mentions-legales",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="bg-[#FAF6F0] py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <header className="pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E513A]">
            Informations réglementaires
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium text-[#231C18] sm:text-5xl">
            Mentions légales
          </h1>
        </header>

        <div className="space-y-6">
          <section className="rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-medium text-[#231C18]">
              1. Éditeur du site
            </h2>
            <dl className="mt-4 divide-y divide-[#E5D9CA]/80 text-sm">
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-[#695D56]">Dénomination sociale</dt>
                <dd className="font-medium text-[#231C18] sm:col-span-2">
                  {SPA_INFO.legalName} — {SPA_INFO.legalForm}
                </dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-[#695D56]">Nom commercial</dt>
                <dd className="text-[#231C18] sm:col-span-2">
                  {SPA_INFO.name}
                </dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-[#695D56]">SIREN / SIRET (siège)</dt>
                <dd className="text-[#231C18] sm:col-span-2">
                  SIREN {SPA_INFO.siren} · SIRET {SPA_INFO.siret}
                </dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-[#695D56]">N° TVA intracommunautaire</dt>
                <dd className="text-[#231C18] sm:col-span-2">{SPA_INFO.vat}</dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-[#695D56]">Activité (NAF / APE)</dt>
                <dd className="text-[#231C18] sm:col-span-2">{SPA_INFO.naf}</dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-[#695D56]">Dirigeantes</dt>
                <dd className="text-[#231C18] sm:col-span-2">
                  {SPA_INFO.directors
                    .map((d) => `${d.name} (${d.role})`)
                    .join(" · ")}
                </dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-[#695D56]">Siège social</dt>
                <dd className="text-[#231C18] sm:col-span-2">
                  {SPA_INFO.address.full}
                </dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-3">
                <dt className="text-[#695D56]">Contact</dt>
                <dd className="text-[#231C18] sm:col-span-2">
                  Téléphone :{" "}
                  <a
                    href={SPA_INFO.phoneHref}
                    className="underline decoration-[#C98B74] underline-offset-4 hover:text-[#9E513A]"
                  >
                    {SPA_INFO.phoneDisplay}
                  </a>{" "}
                  · E-mail :{" "}
                  <a
                    href={SPA_INFO.emailHref}
                    className="underline decoration-[#C98B74] underline-offset-4 hover:text-[#9E513A]"
                  >
                    {SPA_INFO.email}
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-medium text-[#231C18]">
              2. Hébergement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#695D56]">
              Ce site est hébergé par <strong className="font-medium text-[#231C18]">Vercel Inc.</strong>,
              440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#C98B74] underline-offset-4 hover:text-[#9E513A]"
              >
                vercel.com
              </a>
              ).
            </p>
          </section>

          <section className="rounded-3xl border border-[#E5D9CA] bg-[#FFFDF9] p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-medium text-[#231C18]">
              3. Données personnelles &amp; Réservations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#695D56]">
              Ce site vitrine ne collecte ni ne stocke aucune donnée personnelle
              et ne dépose aucun cookie publicitaire. La prise de rendez-vous en
              ligne s&apos;effectue directement via la plateforme tierce{" "}
              <a
                href={SPA_INFO.planityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#C98B74] underline-offset-4 hover:text-[#9E513A]"
              >
                Planity
              </a>
              , soumise à sa propre politique de confidentialité. Pour toute
              question relative à vos données, contactez{" "}
              <a
                href={SPA_INFO.emailHref}
                className="underline decoration-[#C98B74] underline-offset-4 hover:text-[#9E513A]"
              >
                {SPA_INFO.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
