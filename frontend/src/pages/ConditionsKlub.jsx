import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import SEOHead from "../components/SEOHead";
import { trackPageView } from "../utils/analytics";
import { ABONNEMENT_MEMBRE } from "../config/tarifs";
import { lienWhatsApp } from "../config/pass";
import { joursOuverts2027, fermetures } from "../config/klub";

// Repère de la version test : à retirer point par point, une fois validé par Mr K.
const AValider = () => <mark className="bg-red-600 text-white text-xs px-2 py-0.5 ml-2 whitespace-nowrap">À valider</mark>;
const Bloc = ({ titre, children }) => (
  <section className="border-t border-white/10 py-8">
    <h2 className="font-cinzel text-xl text-white mb-4">{titre}</h2>
    <div className="space-y-3 text-neutral-300 leading-relaxed">{children}</div>
  </section>
);

const ConditionsKlub = () => {
  useEffect(() => { trackPageView("klub-conditions"); }, []);
  return (
    <div data-testid="klub-conditions-page" className="pt-32 pb-28 bg-obsidian">
      <SEOHead page="klub" />
      <div className="section-container max-w-3xl">
        <h1 className="font-cinzel font-bold text-3xl sm:text-4xl text-white uppercase tracking-wide mb-6">Les conditions du Klub</h1>
        <p className="text-lg text-[#F4EFE4] leading-relaxed mb-10">
          À partir du 3 janvier 2027, le lundi et le mardi sont réservés aux membres, sauf en période événementielle : les réservations sont alors ouvertes à tous.
        </p>

        <Bloc titre="L'adhésion">
          <p>{ABONNEMENT_MEMBRE}, payés en espèces au salon.</p>
          <p>Elle dure un mois, de date à date. Elle ne se renouvelle pas toute seule : vous repayez seulement si vous voulez continuer.</p>
          <p>Le Klub ouvre le dimanche 3 janvier 2027, avec 50 membres au maximum.</p>
          <p>Vous pouvez demander votre place sur WhatsApp. L'adhésion et le paiement se font ensuite au salon.</p>
          <a href={lienWhatsApp("Bonjour KLEAN, je souhaite devenir membre du Klub. Quand puis-je passer au salon ?")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-gold-400 underline underline-offset-4">
            <MessageCircle size={18} aria-hidden="true" /> Demander ma place sur WhatsApp
          </a>
        </Bloc>

        <Bloc titre="Vos avantages">
          <p>Le tarif membre s'applique aux coupes, aux barbes et aux formules, toute la semaine, y compris pendant les périodes ouvertes à tous.</p>
          <p>Les petites prestations, les rasages et les tarifs étudiants et enfants n'ont pas de tarif membre.</p>
          <p>Le lundi de 13 h à 20 h et le mardi de 10 h à 20 h vous sont réservés, en ligne comme par téléphone.</p>
        </Bloc>

        <Bloc titre="Vos réservations">
          <p>Le lundi et le mardi, réservez jusqu'à la veille à 18 h. Ensuite, le jour même, s'il reste de la place.<AValider /></p>
          <p>Une fois votre rendez-vous confirmé, le salon ne l'annule pas pour donner la place à quelqu'un d'autre.<AValider /></p>
        </Bloc>

        <Bloc titre="Lundis et mardis ouverts à tous en 2027">
          <p>Avant et après les vacances scolaires (zone C), et en décembre, tout le monde peut réserver le lundi et le mardi.<AValider /></p>
          <dl className="mt-4">
            {joursOuverts2027.map(([periode, jours]) => (
              <div key={periode} className="flex flex-col sm:flex-row sm:justify-between gap-x-6 py-3 border-b border-white/5">
                <dt>{periode}</dt>
                <dd className="text-gold-400 sm:text-right">{jours}</dd>
              </div>
            ))}
          </dl>
          <p>Si une autre période s'ajoute, elle est annoncée à l'avance sur cette page.</p>
        </Bloc>

        <Bloc titre="Fermetures du salon">
          <ul className="space-y-2">{fermetures.map((f) => <li key={f}>{f}</li>)}</ul>
          <p>Si le salon ferme une semaine ou plus, votre adhésion est prolongée d'autant.<AValider /></p>
        </Bloc>
      </div>
    </div>
  );
};

export default ConditionsKlub;
