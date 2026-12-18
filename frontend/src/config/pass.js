// Pass annuel KLEAN — décisions du propriétaire (3, 15 et 18 décembre 2026).
// Modifier ici uniquement : la page /pass lit ces valeurs.
export const PASS = {
  nom: "Pass annuel KLEAN",
  coupesPayees: 13,
  coupesOffertes: 2,
  prixCoupe: 31, // nouveau tarif standard coupe adulte, en euros TTC
  quota: 150,
  venteJusquau: "6 janvier 2027",
  valableJusquau: "6 décembre 2027",
  paiementEnLigneDisponible: false,
};
PASS.coupesTotal = PASS.coupesPayees + PASS.coupesOffertes; // 15
PASS.prix = PASS.coupesPayees * PASS.prixCoupe; // 403 €

// WhatsApp du salon (même numéro que le téléphone affiché sur le site).
export const WHATSAPP_NUMERO = "33699393917";
export const lienWhatsApp = (message) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(message)}`;
