// Grille tarifaire KLEAN — affiches du propriétaire (« Tarifs KLEAN »), en vigueur au 26 décembre 2026.
// Prix en euros TTC. membre = tarif réservé aux abonnés KLEAN (abonnement à 6 €/mois). null = pas de tarif membre.
export const TARIFS_DATE_EFFET = new Date("2026-12-26T00:00:00+01:00");
export const TARIFS_DATE_TEXTE = "26 décembre 2026";
export const ABONNEMENT_MEMBRE = "6 € par mois";

export const grilles = [
  { titre: "Premium", lignes: [
    { nom: "Premium transformation", detail: "Soin détente et coiffure transformation inclus", standard: 82, membre: null },
  ]},
  { titre: "Formules", lignes: [
    { nom: "Structure ciseaux + taille de barbe longue", standard: 66, membre: 60 },
    { nom: "Structure ciseaux + taille de barbe courte", standard: 56, membre: 50 },
    { nom: "Coupe + taille de barbe longue", standard: 51, membre: 45 },
    { nom: "Tête rasée + taille de barbe longue", standard: 51, membre: 45 },
    { nom: "Coupe + taille de barbe courte", standard: 46, membre: 40 },
    { nom: "Tête rasée + taille de barbe courte", standard: 46, membre: 40 },
  ]},
  { titre: "Coupes", lignes: [
    { nom: "Structure ciseaux + bouc moustache", standard: 56, membre: null }, // tarif membre à confirmer par le propriétaire
    { nom: "Structure ciseaux", standard: 51, membre: 45 },
    { nom: "Coupe + bouc moustache", standard: 36, membre: 30 },
    { nom: "Coupe", detail: "Finition ciseaux et coiffage inclus", standard: 31, membre: 25 },
  ]},
  { titre: "Barbe traditionnelle", lignes: [
    { nom: "Taille et traçage de barbe longue", detail: "Soin et serviettes chaudes", standard: 36, membre: 30 },
    { nom: "Taille et traçage de barbe courte", detail: "Soin et serviettes chaudes", standard: 31, membre: 25 },
  ]},
  { titre: "Rasages à zéro", colonnes: ["Tondeuse", "Traditionnel"], lignes: [
    { nom: "Rasage tête + barbe", standard: 20, membre: 40 },
    { nom: "Rasage tête", standard: 15, membre: 25 },
    { nom: "Rasage barbe", standard: 15, membre: 25 },
  ]},
  { titre: "Petites prestations", sansMembre: true, lignes: [
    { nom: "Contours tête + bouc", standard: 15, membre: null },
    { nom: "Contours", standard: 10, membre: null },
    { nom: "Rafraîchissement bouc / moustache", standard: 5, membre: null },
    { nom: "Shampoing", standard: 5, membre: null },
  ]},
  { titre: "Étudiants", sousTitre: "de 13 à 19 ans", sansMembre: true, lignes: [
    { nom: "Coupe transformation", standard: 48 },
    { nom: "Structure / coupe aux ciseaux", standard: 38 },
    { nom: "Coupe tondeuse + finition aux ciseaux + barbe naissante", standard: 33 },
    { nom: "Coupe tondeuse + finition aux ciseaux", standard: 28 },
    { nom: "Coupe tondeuse + barbe naissante / bouc moustache", standard: 28 },
    { nom: "Coupe tondeuse", standard: 23 },
  ]},
  { titre: "Enfants", sousTitre: "de 5 à 12 ans", sansMembre: true, lignes: [
    { nom: "Coupe transformation", standard: 32 },
    { nom: "Coupe tondeuse + grand dessin / motif", standard: 27 },
    { nom: "Coupe tondeuse + finition aux ciseaux", standard: 22 },
    { nom: "Coupe tondeuse + petit dessin / motif", standard: 22 },
    { nom: "Coupe simple tondeuse", standard: 17 },
  ]},
];

export const majorations = [
  { quand: "Avant l'ouverture (dès 8 h)", montant: "+ 10", note: "Pas de créneau le dimanche matin" },
  { quand: "Après la fermeture (après 20 h, 19 h le dimanche)", montant: "+ 20", note: "Tous les jours, jours de fête compris" },
];

// Home Service à domicile — décision du propriétaire (19 décembre 2026) :
// prestations au tarif standard + forfait déplacement depuis le salon.
export const homeService = {
  base: "Toutes les prestations au tarif standard",
  deplacements: [
    { quand: "Moins de 30 km et moins de 30 min de trajet", montant: 50 },
    { quand: "Au-delà de 30 km ou de 30 min de trajet", montant: 80 },
  ],
};
