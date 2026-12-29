import { useEffect } from "react";
import SEOHead from "../components/SEOHead";
import { trackPageView } from "../utils/analytics";
import { PASS } from "../config/pass";

// Repère de la version test : à retirer point par point, une fois validé par Mr K.
const AValider = () => <mark className="bg-red-600 text-white text-xs px-2 py-0.5 ml-2 whitespace-nowrap">À valider</mark>;
const Article = ({ n, titre, children }) => (
  <section className="border-t border-white/10 py-7">
    <h2 className="font-cinzel text-lg text-white mb-3">{n}. {titre}</h2>
    <div className="space-y-3 text-neutral-300 leading-relaxed">{children}</div>
  </section>
);

const ConditionsPass = () => {
  useEffect(() => { trackPageView("pass-conditions"); }, []);
  return (
    <div data-testid="pass-conditions-page" className="pt-32 pb-28 bg-obsidian">
      <SEOHead page="passConditions" />
      <div className="section-container max-w-3xl">
        <h1 className="font-cinzel font-bold text-3xl sm:text-4xl text-white uppercase tracking-wide mb-4">Conditions de vente du Pass annuel</h1>
        <p className="text-neutral-300 mb-10">Édition 2026-2027. KLEAN Haircut & Beauty est appelé ci-après « le Salon ».</p>

        <Article n="1" titre="Le Pass">
          <p>Le Pass annuel KLEAN est un titre prépayé et nominatif. Il donne droit à {PASS.coupesTotal} passages : {PASS.coupesPayees} payés et {PASS.coupesOffertes} offerts.</p>
          <p>Vous choisissez à l'achat la prestation de votre Pass. Le prix est de {PASS.coupesPayees} fois le tarif standard de cette prestation, soit {PASS.prix} € TTC pour la coupe.<AValider /></p>
        </Article>

        <Article n="2" titre="Une autre prestation le jour venu">
          <p>Si elle est plus chère, un passage est décompté et vous réglez la différence au tarif standard en vigueur ce jour-là. Si elle est moins chère, un passage est décompté, sans remboursement.</p>
          <p>Les majorations des créneaux hors horaires ne sont jamais incluses.</p>
        </Article>

        <Article n="3" titre="Paiement">
          <p>Le Pass est payé en une fois, avant toute utilisation, en espèces au Salon ou par virement sur le compte professionnel de la société. Il est activé à réception du paiement complet.</p>
        </Article>

        <Article n="4" titre="Ordre des passages">
          <p>Les {PASS.coupesPayees} passages payés sont utilisés avant les {PASS.coupesOffertes} offerts. Les passages offerts n'ont aucune valeur monétaire : ils ne sont ni remboursables, ni échangeables.</p>
        </Article>

        <Article n="5" titre="Vente et validité">
          <p>Le Pass est vendu du 6 décembre 2026 au {PASS.venteJusquau} inclus, dans la limite de {PASS.quota} exemplaires.</p>
          <p>Il est valable jusqu'au {PASS.valableJusquau} inclus. Les passages non utilisés à cette date sont perdus, sauf dans les cas de l'article 11. Ils ne sont pas reportés sur l'édition suivante.</p>
        </Article>

        <Article n="6" titre="Bénéficiaires">
          <p>Le Pass sert au titulaire et à un seul proche de sa famille, désigné par écrit à l'achat sur présentation d'un justificatif d'identité. Ce proche peut être remplacé une seule fois, sur demande par e-mail.</p>
          <p>Le Pass ne peut être ni cédé, ni prêté, ni revendu.</p>
        </Article>

        <Article n="7" titre="Réservation">
          <p>Les passages s'utilisent sur rendez-vous, selon les disponibilités du Salon. Un passage est décompté une fois la prestation réalisée.</p>
          <p>Le Pass ne se cumule avec aucune autre offre ni avec le tarif membre. Il ne donne pas le statut de membre du KLUB of KLEAN.</p>
          <p>À partir du 3 janvier 2027, le lundi et le mardi sont réservés aux membres du Klub. Le Pass seul s'utilise donc du mercredi au dimanche.<AValider /></p>
        </Article>

        <Article n="8" titre="Annulation, retard, absence">
          <p>Un rendez-vous annulé moins de 24 heures à l'avance, ou non honoré, décompte un passage. Au-delà de 15 minutes de retard, le Salon peut annuler le rendez-vous dans les mêmes conditions.</p>
        </Article>

        <Article n="9" titre="Achat au Salon">
          <p>Le Pass acheté et payé au Salon est définitif : aucun droit de rétractation ne s'applique. Il n'est ni remboursable, ni échangeable, sauf dans les cas de l'article 11.</p>
        </Article>

        <Article n="10" titre="Achat à distance">
          <p>Si le Pass est commandé et payé sans passage au Salon, vous disposez de 14 jours pour vous rétracter, par une déclaration écrite sans ambiguïté.</p>
          <p>Si vous avez demandé à l'utiliser avant la fin de ce délai, les passages déjà utilisés restent dus, au tarif standard payé pour chacun. Le solde est remboursé sous 14 jours.</p>
        </Article>

        <Article n="11" titre="Fermeture du Salon">
          <p>Si le Salon cesse définitivement son activité, les passages payés non utilisés sont remboursés au prix payé pour chacun. Une fermeture temporaire de plus de 7 jours consécutifs prolonge la validité du Pass d'autant.</p>
        </Article>

        <Article n="12" titre="Perte, vol et fraude">
          <p>La perte du support ne fait perdre aucun passage. Son remplacement coûte 8 € TTC pour une carte imprimée et 15 € TTC pour une carte NFC.</p>
          <p>En cas de fraude avérée, si le titulaire n'y met pas fin après une demande écrite, le Salon peut mettre fin au Pass.</p>
        </Article>

        <Article n="13" titre="Données personnelles">
          <p>Le Salon enregistre les nom, prénom et téléphone du titulaire, l'identité du proche, les paiements et les passages, uniquement pour gérer le Pass. Vous pouvez y accéder, les corriger ou demander leur suppression. Les pièces d'identité sont seulement présentées, jamais conservées.</p>
        </Article>

        <Article n="14" titre="Réclamations et médiation">
          <p>Adressez toute réclamation au Salon. Sans solution amiable, vous pouvez saisir gratuitement le médiateur de la consommation :<mark className="bg-red-600 text-white text-xs px-2 py-0.5 ml-2">À compléter : nom et site du médiateur</mark></p>
          <p>Le droit français s'applique.</p>
        </Article>

        <Article n="15" titre="Le vendeur">
          <p>KLEAN Haircut & Beauty, SASU au capital de 1 000 €, SIREN 103 738 282, RCS Évry, 11 place du Plessis Saucourt, 91250 Tigery. Téléphone : 09 62 49 68 36. E-mail : kleanhaircutparis.contact@gmail.com.<AValider /></p>
        </Article>
      </div>
    </div>
  );
};

export default ConditionsPass;
