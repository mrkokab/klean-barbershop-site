// Grille tarifaire KLEAN. Les valeurs sont dans src/content/tarifs.json,
// modifiable depuis le back-office (www.kleanbarbershop.fr/admin).
// Prix en euros TTC. membre = tarif réservé aux abonnés KLEAN. null = pas de tarif membre.
import data from "../content/tarifs.json";

export const TARIFS_DATE_EFFET = new Date(`${data.date_effet}T00:00:00+01:00`);
export const TARIFS_DATE_TEXTE = data.date_effet_texte;
export const ABONNEMENT_MEMBRE = data.abonnement_membre;

export const grilles = data.grilles.map((g) => ({
  titre: g.titre,
  sousTitre: g.sous_titre || undefined,
  jeunes: Boolean(g.jeunes),
  sansMembre: Boolean(g.sans_membre || g.jeunes),
  colonnes: g.colonnes && g.colonnes.length === 2 ? g.colonnes : undefined,
  lignes: (g.lignes || []).map((l) => ({
    nom: l.nom,
    detail: l.detail || undefined,
    standard: l.standard,
    membre: l.membre === undefined || l.membre === "" ? null : l.membre,
  })),
}));

export const majorations = data.majorations || [];
export const homeService = data.home_service;

// Prix d'une prestation adulte par son nom exact (null si introuvable).
export const prixDe = (nom) => {
  for (const g of grilles) {
    if (g.jeunes) continue;
    const l = g.lignes.find((x) => x.nom === nom);
    if (l) return l;
  }
  return null;
};
