export const SITE_URL = "https://atama-spa-by-mk.vercel.app";

export const SPA_INFO = {
  name: "Atama Spa by Mk",
  shortName: "Atama",
  subtitle: "Head Spa · Kobido · Drainage · Montpellier",
  legalName: "ATAMA SPA BY MK",
  legalForm: "Société par actions simplifiée (SAS)",
  siren: "932 885 767",
  siret: "932 885 767 00016",
  vat: "FR24932885767",
  naf: "96.04Z — Entretien corporel",
  createdDate: "5 octobre 2024",
  directors: [
    { name: "Kheira Fatma Boucetta", role: "Présidente" },
    { name: "Morgane Jeanne Marie Level", role: "Directrice Générale" },
  ],
  team: ["Morgane", "Kheira"] as const,
  address: {
    street: "6 Avenue de l'École d'Agriculture Gabriel Buchet",
    postalCode: "34000",
    city: "Montpellier",
    country: "France",
    full: "6 Avenue de l'École d'Agriculture Gabriel Buchet, 34000 Montpellier",
  },
  geo: {
    latitude: 43.6122498,
    longitude: 3.8615168,
  },
  phoneDisplay: "09 82 73 30 24",
  phoneHref: "tel:+33982733024",
  email: "atama.spabymk@gmail.com",
  emailHref: "mailto:atama.spabymk@gmail.com",
  planityUrl: "https://www.planity.com/atama-spa-by-mk-34000-montpellier",
  instagramHandle: "@Atama_Spa_MK",
  instagramUrl: "https://www.instagram.com/atama_spa_mk/",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Atama+Spa+by+Mk+6+Avenue+de+l%27%C3%89cole+d%27Agriculture+Gabriel+Buchet+34000+Montpellier",
  accessNote:
    "Première porte sur la gauche. ATAMA sur la porte. N'ayant pas de salle d'attente, merci de frapper à la porte si la porte est entrouverte ou de patienter que l'on vienne vous accueillir.",
  parkingNote:
    "Vous avez la possibilité de vous garer dans les rues adjacentes.",
  ratings: {
    googleScore: "5,0",
    googleCount: 61,
    planityScore: "5,0",
    planityCount: 52,
    planityBreakdown: [
      { label: "Accueil", score: "5,0 / 5" },
      { label: "Propreté", score: "5,0 / 5" },
      { label: "Cadre & Ambiance", score: "5,0 / 5" },
      { label: "Qualité de la prestation", score: "5,0 / 5" },
    ],
  },
  hours: [
    { days: "Lundi – Vendredi", time: "09h00 – 20h00" },
    { days: "Samedi", time: "09h00 – 19h00" },
    { days: "Dimanche", time: "Fermé" },
  ],
  hoursByDay: [
    { day: "Lundi", hours: "09h00 – 20h00" },
    { day: "Mardi", hours: "09h00 – 20h00" },
    { day: "Mercredi", hours: "09h00 – 20h00" },
    { day: "Jeudi", hours: "09h00 – 20h00" },
    { day: "Vendredi", hours: "09h00 – 20h00" },
    { day: "Samedi", hours: "09h00 – 19h00" },
    { day: "Dimanche", hours: "Fermé" },
  ],
  products: [
    {
      brand: "Alfaparf Milano — Semi di Lino",
      usage: "Soins capillaires professionnels utilisés lors des rituels Head Spa.",
    },
    {
      brand: "COSRX",
      usage: "Option masque visage PDRN acid hyaluronic.",
    },
    {
      brand: "BIODANCE",
      usage: "Option patch yeux collagen peptide.",
    },
  ],
} as const;

export const SPA_IMAGES = {
  logoWall: {
    src: "/images/01-logo-mural-atama.jpg",
    alt: "Logo mural en relief Atama Head Spa sur mur lin crème à Montpellier",
    width: 4624,
    height: 2608,
  },
  cabinPanorama: {
    src: "/images/02-cabine-head-spa-ensemble.jpg",
    alt: "Cabine privative lumineuse Atama Spa by Mk à Montpellier avec lit Head Spa, fauteuil terracotta et voilages crème",
    width: 3264,
    height: 1840,
  },
  headSpaBed: {
    src: "/images/03-lit-head-spa-arceau.jpg",
    alt: "Lit Head Spa japonais équipé d'un arceau d'eau cuivré et d'un dôme vapeur chez Atama Spa by Mk",
    width: 4383,
    height: 2608,
  },
  counterTerracotta: {
    src: "/images/04-comptoir-terracotta-produits.jpg",
    alt: "Comptoir terracotta de l'institut avec appliques en bois, produits Alfaparf Milano Semi di Lino et attestations de formation de Kheira Boucetta et Morgane Level",
    width: 2048,
    height: 1152,
  },
  menuEasel: {
    src: "/images/05-carte-des-soins-chevalet.jpg",
    alt: "Chevalet double arche terracotta de la carte des soins sur table d'appoint en bois avec fleurs séchées",
    width: 2048,
    height: 1152,
  },
  teaCorner: {
    src: "/images/06-coin-detente-tisanerie.jpg",
    alt: "Coin accueil et tisanerie d'Atama Spa by Mk avec fauteuil terracotta, miroir mouluré et infusions offertes",
    width: 1862,
    height: 1108,
  },
} as const;

export interface ServiceItem {
  name: string;
  careDuration?: string;
  planitySlot: string;
  price: string;
  priceValue: number;
  description?: string;
  practitioner?: string;
  badge?: string;
}

export interface ServiceCategory {
  id: string;
  shortLabel: string;
  title: string;
  subtitle?: string;
  description?: string;
  notices?: string[];
  practitionerNote?: string;
  items: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "head-spa",
    shortLabel: "Head Spa",
    title: "Head Spa japonais",
    subtitle: "Dès 45 € · 4 rituels",
    notices: ["Séchage & infusion inclus dans la prestation"],
    practitionerNote: "Réalisé par Morgane ou Kheira",
    items: [
      {
        name: "Envolée de sakura 30'",
        careDuration: "30 min",
        planitySlot: "Créneau 1h",
        price: "45 €",
        priceValue: 45,
        description:
          "Massage sur cheveux secs avec synergie d'huiles adaptée au cuir chevelu, gommage du cuir chevelu, deux shampoings, soin démêlant & hydratant, massage manuel avec accessoires, massage nuque et trapèzes sous l'arceau d'eau, rinçage, séchage et infusion.",
      },
      {
        name: "Évasion japonaise 45'",
        careDuration: "45 min",
        planitySlot: "Créneau 1h 15min",
        price: "75 €",
        priceValue: 75,
        description:
          "Comprend le rituel « Envolée de Sakura » complété par 15 minutes de massage du cuir chevelu supplémentaires.",
      },
      {
        name: "Balade à hakone 1h",
        careDuration: "1h",
        planitySlot: "Créneau 1h 30min",
        price: "115 €",
        priceValue: 115,
        description:
          "Comprend le rituel « Évasion japonaise » + démaquillage, soin contour des yeux, détente sous le dôme de vapeur avec massage des bras et des mains.",
      },
      {
        name: "Voyage de soie 1h30",
        careDuration: "1h30",
        planitySlot: "Créneau 2h",
        price: "145 €",
        priceValue: 145,
        description:
          "Comprend le rituel « Balade à hakone » + un soin du visage complet (nettoyage, gommage, masque et massage).",
      },
    ],
  },
  {
    id: "rituels-signature",
    shortLabel: "Rituels signature",
    title: "Rituel signature bien-être",
    subtitle: "Dès 110 € · 4 rituels combinés",
    description:
      "Un rituel signature combinant les bienfaits du Kobido, du drainage et de l'aculifting à l'expérience sensorielle du Headspa pour relâcher les tensions, revitaliser les traits et harmoniser le corps et l'esprit.",
    items: [
      {
        name: "Rituel signature éclat",
        planitySlot: "Créneau 1h 50min",
        price: "155 €",
        priceValue: 155,
        practitioner: "Kheira",
        description:
          "50 minutes de Kobido associées à 30 minutes de Headspa pour détendre les tensions, relancer l'éclat du visage et offrir un profond moment de bien-être.",
      },
      {
        name: "Rituel Détox signature",
        planitySlot: "Créneau 1h 45min",
        price: "125 €",
        priceValue: 125,
        practitioner: "Morgane",
        description:
          "Association d'un drainage lymphatique de 45 minutes ventre + jambes et du Headspa de 30 minutes pour stimuler la circulation, libérer les tensions et procurer une profonde sensation de légèreté.",
      },
      {
        name: "Rituel Energie & Eclat",
        planitySlot: "Créneau 1h 50min",
        price: "110 €",
        priceValue: 110,
        practitioner: "Morgane ou Kheira",
        description:
          "Association de l'aculifting et du Headspa pour lisser les traits, raviver l'éclat du visage et offrir une profonde détente.",
      },
      {
        name: "Rituel Lift Signature",
        planitySlot: "Créneau 2h 20min",
        price: "185 €",
        priceValue: 185,
        practitioner: "Kheira",
        description:
          "Alliance d'un Kobido 50' et d'un aculifting : deux techniques complémentaires pour lisser les traits, stimuler la circulation, tonifier et redonner luminosité et vitalité à la peau.",
      },
    ],
  },
  {
    id: "kobido",
    shortLabel: "Kobido",
    title: "Massage facial (Kobido)",
    subtitle: "Dès 120 € · Lifting naturel japonais",
    description:
      "Massage facial japonais composé de mouvements toniques et appuyés pour stimuler la circulation sanguine, raffermir les muscles du visage et agir comme un lifting naturel tout en drainant et lissant les traits.",
    practitionerNote: "Séances unitaires assurées par Kheira",
    items: [
      {
        name: "Massage Kobido 50 min",
        careDuration: "50 min",
        planitySlot: "Créneau 1h 10min",
        price: "120 €",
        priceValue: 120,
        practitioner: "Kheira",
        description:
          "Rituel détente aux Oshiboris, massage Kobido et réveil aux Gua Sha.",
      },
      {
        name: "Massage global Kobido 1h15",
        careDuration: "1h15",
        planitySlot: "Créneau 1h 30min",
        price: "150 €",
        priceValue: 150,
        practitioner: "Kheira",
        description:
          "Rituel détente aux Oshiboris, peeling doux, massage Kobido, masque personnalisé et rituel aux Gua Sha.",
      },
      {
        name: "Forfait 3 séances Kobido 50 min",
        careDuration: "3 × 50 min",
        planitySlot: "Créneau 1h 10min",
        price: "310 €",
        priceValue: 310,
        badge: "Forfait 3 séances",
      },
    ],
  },
  {
    id: "drainage-institut",
    shortLabel: "Drainage institut",
    title: "Drainage Lymphatique",
    subtitle: "En institut · Dès 45 €",
    description:
      "Technique de massage doux conçue pour stimuler la circulation de la lymphe. Favorise l'élimination des toxines, réduit la rétention d'eau, améliore la qualité de la peau et soulage les jambes lourdes.",
    notices: ["Paiement en 3x possible pour les cures"],
    practitionerNote: "Assuré par Morgane",
    items: [
      {
        name: "Ventre + jambes : la séance 45'",
        careDuration: "45 min",
        planitySlot: "Créneau 1h 15min",
        price: "90 €",
        priceValue: 90,
      },
      {
        name: "Corps entier : La séance 1h",
        careDuration: "1h",
        planitySlot: "Créneau 1h 15min",
        price: "110 €",
        priceValue: 110,
      },
      {
        name: "Cure de 6 séances ventre + jambes",
        careDuration: "6 séances",
        planitySlot: "Créneau 1h 15min",
        price: "500 €",
        priceValue: 500,
        badge: "Paiement en 3x possible",
      },
      {
        name: "Cure de 6 séances corps entier",
        careDuration: "6 séances",
        planitySlot: "Créneau 1h 45min",
        price: "600 €",
        priceValue: 600,
        badge: "Paiement en 3x possible",
      },
      {
        name: "Grossesse",
        planitySlot: "Créneau 1h",
        price: "45 €",
        priceValue: 45,
        description: "À partir du 4e mois sans pathologie associée.",
      },
    ],
  },
  {
    id: "drainage-domicile",
    shortLabel: "Drainage domicile",
    title: "Drainage lymphatique à domicile",
    subtitle: "Rayon de 5 km autour de l'institut · Dès 110 €",
    notices: [
      "À domicile dans un rayon de 5 km autour de l'institut",
      "Paiement en 3x possible pour les cures",
    ],
    practitionerNote: "Assuré par Morgane",
    items: [
      {
        name: "Ventre + jambes : la séance 45'",
        careDuration: "45 min",
        planitySlot: "Créneau 50min",
        price: "110 €",
        priceValue: 110,
      },
      {
        name: "Corps entier : la séance 1h15",
        careDuration: "1h15",
        planitySlot: "Créneau 1h 45min",
        price: "130 €",
        priceValue: 130,
      },
      {
        name: "Cure de 6 séances : Ventre + jambes",
        careDuration: "6 séances",
        planitySlot: "Créneau 50min",
        price: "630 €",
        priceValue: 630,
        badge: "Paiement en 3x possible",
      },
      {
        name: "Cure de 6 séances corps entier",
        careDuration: "6 séances",
        planitySlot: "Créneau 1h 45min",
        price: "740 €",
        priceValue: 740,
        badge: "Paiement en 3x possible",
      },
    ],
  },
  {
    id: "quatre-mains",
    shortLabel: "4 mains",
    title: "Massage signature 4 mains",
    subtitle: "Soin simultané par Morgane & Kheira · 150 €",
    description:
      "En parfaite harmonie, nos deux praticiennes prennent soin de vous simultanément : l'une réalise un Kobido pour lisser les traits et illuminer le teint, l'autre pratique un massage drainant du ventre complété par un massage enveloppant des mains et des pieds. Merci de préciser vos demandes spécifiques lors de la réservation.",
    practitionerNote: "Réalisé simultanément par Morgane & Kheira",
    items: [
      {
        name: "Massage signature 4 mains",
        planitySlot: "Créneau 1h",
        price: "150 €",
        priceValue: 150,
        description:
          "Temps d'accueil suivi d'une chorégraphie de gestes synchronisés : Kobido visage + massage drainant du ventre, des mains et des pieds.",
      },
    ],
  },
  {
    id: "aculifting",
    shortLabel: "Aculifting",
    title: "Aculifting",
    subtitle: "Dès 75 € · 2 formules",
    practitionerNote: "Assuré par Morgane ou Kheira",
    items: [
      {
        name: "Séance d'aculift",
        planitySlot: "Créneau 1h",
        price: "75 €",
        priceValue: 75,
      },
      {
        name: "Cinq séances d'aculifting 45'",
        careDuration: "5 × 45 min",
        planitySlot: "Créneau 1h",
        price: "350 €",
        priceValue: 350,
        description:
          "Cinq séances d'aculifting à 7 jours d'intervalle pour les trois premières séances.",
        badge: "Cure 5 séances",
      },
    ],
  },
  {
    id: "intra-buccal",
    shortLabel: "Intra-buccal",
    title: "Massage Intra-buccal",
    subtitle: "Dès 130 € · Relâchement mâchoire & masséters",
    description:
      "Technique réalisée à l'intérieur de la bouche avec des gants ainsi qu'à l'extérieur du visage pour travailler en profondeur les muscles sollicités par le stress et le bruxisme (masséters), soulager les tensions de la mâchoire et assouplir les tissus.",
    practitionerNote: "Assuré par Morgane ou Kheira",
    items: [
      {
        name: "Massage Intra-buccal 1h00",
        careDuration: "1h00",
        planitySlot: "Créneau 1h 30min",
        price: "130 €",
        priceValue: 130,
      },
      {
        name: "Forfait 3 massages Intra-buccal 1h00",
        careDuration: "3 × 1h00",
        planitySlot: "Créneau 1h 15min",
        price: "340 €",
        priceValue: 340,
        badge: "Forfait 3 séances",
      },
    ],
  },
  {
    id: "options-visage",
    shortLabel: "Options visage",
    title: "Options soin visage",
    subtitle: "Compléments dès 5 €",
    practitionerNote: "Assurées par Morgane ou Kheira",
    items: [
      {
        name: "Option masque COSRX PDRN acid hyaluronic",
        careDuration: "10 min",
        planitySlot: "10 min",
        price: "10 €",
        priceValue: 10,
      },
      {
        name: "Patch yeux BIODANCE collagen peptide",
        careDuration: "10 min",
        planitySlot: "10 min",
        price: "5 €",
        priceValue: 5,
      },
    ],
  },
];

export interface VerifiedReview {
  id: string;
  date: string;
  rating: string;
  service: string;
  quote: string;
  authorLabel: "Cliente vérifiée Planity";
}

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: "rev-1",
    date: "14/12/2026",
    rating: "5,0 / 5",
    service: "Envolée de sakura 30'",
    quote:
      "Un accueil et un soin tout en douceur, efficace au possible et je suis ressortie tout en zénitude ! Les produits utilisés sont d'une grande qualité. Merci encore !",
    authorLabel: "Cliente vérifiée Planity",
  },
  {
    id: "rev-2",
    date: "29/11/2026",
    rating: "5,0 / 5",
    service: "Balade à hakone 1h",
    quote:
      "J'ai testé le head spa et j'ai passé un moment en total déconnexion. De l'accueil à la fin de la prestation, Kheira a été d'une douceur et d'une gentillesse incroyable. Je recommande sans hésitation.",
    authorLabel: "Cliente vérifiée Planity",
  },
  {
    id: "rev-3",
    date: "21/11/2026",
    rating: "5,0 / 5",
    service: "Évasion japonaise 45'",
    quote:
      "Un véritable moment de détente ! J'ai eu la chance de profiter pour la première fois de 45 min de Head Spa dans une ambiance relaxante et bienveillante. Un moment dont je me souviendrai longtemps !!",
    authorLabel: "Cliente vérifiée Planity",
  },
  {
    id: "rev-4",
    date: "16/11/2026",
    rating: "5,0 / 5",
    service: "Envolée de sakura 30'",
    quote:
      "2ème séance Head Spa avec Kheira, ravie tout comme ma 1ère fois avec Morgane ! Je reviendrai volontiers avec l'une ou l'autre !",
    authorLabel: "Cliente vérifiée Planity",
  },
  {
    id: "rev-5",
    date: "08/10/2026",
    rating: "5,0 / 5",
    service: "Séance d'aculift",
    quote:
      "Ravie de ma première séance d'Aculift avec Morgane, tout était parfait. Merci",
    authorLabel: "Cliente vérifiée Planity",
  },
  {
    id: "rev-6",
    date: "12/09/2026",
    rating: "5,0 / 5",
    service: "Rituel Lift Signature",
    quote:
      "Formidable !! Tout est appréciable, l'accueil, l'ambiance et pour ce qui est de la prestation : que du bonheur !! Professionnalisme, gestes précis et de grande qualité",
    authorLabel: "Cliente vérifiée Planity",
  },
];

export const GIFT_PRESETS = [
  { label: "Montant libre", detail: "Le bénéficiaire choisit son soin" },
  { label: "Envolée de sakura 30' — 45 €", detail: "Head Spa japonais" },
  { label: "Évasion japonaise 45' — 75 €", detail: "Head Spa japonais" },
  { label: "Balade à hakone 1h — 115 €", detail: "Head Spa & dôme vapeur" },
  { label: "Voyage de soie 1h30 — 145 €", detail: "Head Spa & soin visage" },
  { label: "Massage Kobido 50 min — 120 €", detail: "Massage facial japonais" },
  {
    label: "Drainage lymphatique corps entier 1h — 110 €",
    detail: "Soin en institut",
  },
  {
    label: "Massage signature 4 mains 1h — 150 €",
    detail: "Soin simultané Morgane & Kheira",
  },
  {
    label: "Rituel signature éclat — 155 €",
    detail: "Kobido 50' + Head Spa 30'",
  },
] as const;
