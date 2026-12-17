import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SITE_URL, SPA_INFO } from "@/data/spa";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Atama Spa by Mk — Head Spa japonais, Kobido & Drainage à Montpellier",
    template: "%s | Atama Spa by Mk — Montpellier",
  },
  description:
    "Cabine privative à Montpellier dédiée au Head Spa japonais, massage facial Kobido, drainage lymphatique (institut & domicile), aculifting et rituels 4 mains. Noté 5,0 / 5 sur Google et Planity.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: SPA_INFO.name,
    title: "Atama Spa by Mk — Head Spa japonais, Kobido & Drainage à Montpellier",
    description:
      "Head Spa japonais dès 45 €, Kobido, drainage lymphatique institut & domicile, massage 4 mains et bons cadeaux à Montpellier. Réservation 24h/24 sur Planity.",
    images: [
      {
        url: "/images/02-cabine-head-spa-ensemble.jpg",
        width: 3264,
        height: 1840,
        alt: "Cabine privative Atama Spa by Mk à Montpellier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atama Spa by Mk — Head Spa & Kobido à Montpellier",
    description:
      "Cabine privative à Montpellier : Head Spa japonais, Kobido, drainage lymphatique et rituels signature.",
    images: ["/images/02-cabine-head-spa-ensemble.jpg"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["DaySpa", "HealthAndBeautyBusiness"],
  name: SPA_INFO.name,
  legalName: SPA_INFO.legalName,
  url: SITE_URL,
  image: [
    `${SITE_URL}/images/02-cabine-head-spa-ensemble.jpg`,
    `${SITE_URL}/images/03-lit-head-spa-arceau.jpg`,
    `${SITE_URL}/images/04-comptoir-terracotta-produits.jpg`,
  ],
  telephone: "+33982733024",
  email: SPA_INFO.email,
  priceRange: "45€ - 740€",
  address: {
    "@type": "PostalAddress",
    streetAddress: SPA_INFO.address.street,
    postalCode: SPA_INFO.address.postalCode,
    addressLocality: SPA_INFO.address.city,
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SPA_INFO.geo.latitude,
    longitude: SPA_INFO.geo.longitude,
  },
  hasMap: SPA_INFO.googleMapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    ratingCount: SPA_INFO.ratings.planityCount,
  },
  sameAs: [SPA_INFO.planityUrl, SPA_INFO.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#FAF6F0] text-[#231C18] selection:bg-[#C98B74]/30 selection:text-[#231C18]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
