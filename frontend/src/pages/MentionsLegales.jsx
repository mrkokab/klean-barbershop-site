import { TELEPHONE, TELEPHONE_LIEN } from "../config/contact";
import SEOHead from "../components/SEOHead";

const AFournir = ({ children }) => <mark className="bg-red-600 text-white px-2">À compléter : {children}</mark>;
const Bloc = ({ titre, children }) => (
  <section className="border-t border-white/10 py-8">
    <h2 className="font-cinzel text-xl text-white mb-4">{titre}</h2>
    <div className="space-y-2 text-neutral-300 leading-relaxed">{children}</div>
  </section>
);

const MentionsLegales = () => (
  <div data-testid="mentions-page" className="pt-32 pb-28 bg-obsidian">
    <SEOHead page="legal" />
    <div className="section-container max-w-3xl">
      <h1 className="font-cinzel font-bold text-3xl sm:text-4xl text-white uppercase tracking-wide mb-10">Mentions légales</h1>
      <Bloc titre="Éditeur">
        <p>KLEAN Haircut &amp; Beauty, société par actions simplifiée unipersonnelle au capital de 1 000 €.</p>
        <p>SIREN 103 738 282, RCS Évry.</p>
        <p>Siège et salon : 11 Place du Plessis Saucourt, 91250 Tigery, France.</p>
        <p>Téléphone : <a className="text-gold-400" href={TELEPHONE_LIEN}>{TELEPHONE}</a>. E-mail : <a className="text-gold-400 break-all" href="mailto:kleanhaircutparis.contact@gmail.com">kleanhaircutparis.contact@gmail.com</a>.</p>
        <p>TVA intracommunautaire : <AFournir>numéro de TVA</AFournir></p>
        <p>Directeur de la publication : <AFournir>nom du président</AFournir></p>
      </Bloc>
      <Bloc titre="Hébergeur"><p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. <a className="text-gold-400" href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a></p></Bloc>
      <Bloc titre="Données personnelles">
        <p>Ce site n'enregistre aucune information saisie par ses visiteurs. La demande de Home Service prépare un message que vous envoyez vous-même sur WhatsApp. Les rendez-vous sont pris sur Planity.</p>
        <p>La fréquentation est mesurée avec Vercel Web Analytics, sans cookie. Les polices et la carte sont fournies par Google, qui reçoit votre adresse IP lors de leur affichage.</p>
        <p>Pour consulter, corriger ou supprimer les données que le salon détient sur vous, écrivez à l'adresse ci-dessus. Vous pouvez aussi saisir la <a className="text-gold-400" href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
      </Bloc>
      <Bloc titre="Médiation"><p>En cas de litige non résolu avec le salon : <AFournir>médiateur de la consommation</AFournir></p></Bloc>
      <Bloc titre="Propriété intellectuelle"><p>Les textes, photos et logos de ce site ne peuvent pas être réutilisés sans l'accord écrit du salon.</p></Bloc>
    </div>
  </div>
);

export default MentionsLegales;
