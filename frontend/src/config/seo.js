// SEO Configuration for KLEAN Barbershop
// Optimized for local search: barbier Tigery, barbershop Essonne, coiffeur homme

import avis from "../content/avis.json";

export const seoConfig = {
  siteName: "KLEAN Barbershop",
  siteUrl: "https://www.kleanbarbershop.fr",
  defaultImage: "https://www.kleanbarbershop.fr/KleanLogoNoir.jpg",
  
  pages: {
    home: {
      path: "/",
      title: "KLEAN Barbershop Tigery | Barbier Premium & Coiffeur Homme Essonne",
      description: "Barbier premium à Tigery (91). Coupes modernes, dégradés précis, tresses, locks et soins barbe. Salon haut de gamme dans l'Essonne. Réservez votre rendez-vous.",
      keywords: "barbier Tigery, barbershop Tigery, coiffeur homme Tigery, barbier Essonne, dégradé Tigery, coiffure homme 91250"
    },
    services: {
      path: "/prestations",
      title: "Tarifs & Prestations | KLEAN Barbershop Tigery - Coupes, Barbe, Tresses",
      description: "Découvrez nos tarifs : coupe adulte 31 €, formules coupe + barbe, rasages, tresses et locks. Barbier professionnel à Tigery (91). Prix transparents, service premium.",
      keywords: "tarif barbier Tigery, prix coupe homme Essonne, barbier premium Tigery, rasage barbe 91"
    },
    vip: {
      path: "/prestations",
      title: "Expérience VIP | Barbier Luxe Tigery - KLEAN Barbershop",
      description: "Offrez-vous l'expérience KLEAN Exclusive : 3h de soins premium avec coupe, barbe, massage et serviettes chaudes. Barbier haut de gamme à Tigery.",
      keywords: "barbier luxe Tigery, experience VIP barbershop, soin premium homme Essonne"
    },
    pass: {
      path: "/pass",
      title: "Pass annuel 15 prestations - 403 € | KLEAN Barbershop Tigery",
      description: "Pass annuel KLEAN : 13 prestations payées + 2 offertes, dès 403 €. En vente au salon jusqu'au 31 janvier 2027, pour vous ou un proche. Réservez sur WhatsApp, finalisez au salon. Édition limitée.",
      keywords: "pass coupe Tigery, forfait barbier Essonne, carnet coupes KLEAN"
    },
    passConditions: {
      path: "/pass/conditions",
      title: "Conditions de vente du Pass annuel | KLEAN Barbershop Tigery",
      description: "Prix, validité, utilisation et remboursement du Pass annuel KLEAN, en vente au salon de Tigery jusqu'au 31 janvier 2027.",
      keywords: ""
    },
    klub: {
      path: "/klub/conditions",
      title: "Conditions du Klub of KLEAN | KLEAN Barbershop Tigery",
      description: "Adhésion, tarif membre, lundis et mardis réservés et fermetures du salon KLEAN à Tigery.",
      keywords: ""
    },
    gallery: {
      path: "/galerie",
      title: "Galerie | Coupes & Réalisations - KLEAN Barbershop Tigery",
      description: "Découvrez nos réalisations : dégradés, coupes modernes, tresses africaines et locks. Portfolio de KLEAN Barbershop, barbier à Tigery (91).",
      keywords: "photos coupe homme Tigery, dégradé barbier Essonne, tresses africaines 91, locks Tigery"
    },
    about: {
      path: "/a-propos",
      title: "À Propos | KLEAN Barbershop - Votre Barbier à Tigery (91)",
      description: "KLEAN Barbershop, votre barbier premium à Tigery depuis 2021. Expertise en coupes modernes, coiffures afro et soins barbe dans l'Essonne.",
      keywords: "barbier Tigery présentation, salon coiffure homme Essonne, barbershop 91250"
    },
    reviews: {
      path: "/avis",
      title: `Avis Clients | KLEAN Barbershop Tigery - ${avis.note_google}/5 sur Google`,
      description: `Les avis de nos clients : ${avis.note_google}/5 sur ${avis.nombre_avis_google} avis Google (relevé du ${avis.date_releve}). KLEAN Barbershop, barbier à Tigery (91).`,
      keywords: "avis barbier Tigery, meilleur barbershop Essonne, témoignages coiffeur homme 91"
    },
    faq: {
      path: "/faq",
      title: "FAQ | Questions Fréquentes - KLEAN Barbershop Tigery",
      description: "Toutes les réponses à vos questions sur KLEAN Barbershop : tarifs, horaires, prestations tresses et locks, réservation à Tigery (91).",
      keywords: "FAQ barbier Tigery, questions barbershop Essonne, horaires coiffeur Tigery"
    },
    notFound: {
      path: null,
      title: "Page introuvable | KLEAN Barbershop Tigery",
      description: "Cette page n'existe pas ou a été déplacée.",
      keywords: ""
    },
    contact: {
      path: "/contact",
      title: "Contact & Réservation | KLEAN Barbershop - 11 Place du Plessis Saucourt Tigery",
      description: "Réservez chez KLEAN Barbershop : 11 Place du Plessis Saucourt, 91250 Tigery. Tél: 09 62 49 68 36. Ouvert 7j/7. Barbier premium Essonne.",
      keywords: "adresse barbier Tigery, contact barbershop Essonne, réservation coiffeur homme 91250, horaires KLEAN"
    }
  },
  
  // Schema.org LocalBusiness markup
  localBusiness: {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    "name": "KLEAN Barbershop",
    "image": "https://www.kleanbarbershop.fr/KleanLogoNoir.jpg",
    "url": "https://www.kleanbarbershop.fr",
    "telephone": "+33962496836",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "11 Place du Plessis Saucourt",
      "addressLocality": "Tigery",
      "postalCode": "91250",
      "addressCountry": "FR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 48.6418,
      "longitude": 2.5165
    },
    "openingHoursSpecification": [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Monday", "opens": "13:00", "closes": "20:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Tuesday", "opens": "10:00", "closes": "20:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Wednesday", "opens": "10:00", "closes": "20:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Thursday", "opens": "10:00", "closes": "20:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "10:00", "closes": "20:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "10:00", "closes": "20:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "13:00", "closes": "19:00" }
    ],
    "priceRange": "€€"
  }
};

export default seoConfig;
