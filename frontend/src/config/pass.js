// Pass annuel KLEAN. Les valeurs sont dans src/content/pass.json,
// modifiable depuis le back-office (www.kleanbarbershop.fr/admin).
import data from "../content/pass.json";

export const PASS = { ...data };
PASS.coupesTotal = PASS.coupesPayees + PASS.coupesOffertes;
PASS.prix = PASS.coupesPayees * PASS.prixCoupe;

// WhatsApp du salon (mobile). Le téléphone affiché est le fixe : voir contact.js.
export const WHATSAPP_NUMERO = data.whatsapp;
export const lienWhatsApp = (message) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(message)}`;
