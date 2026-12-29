import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Crown, MessageCircle, Banknote, Landmark, CreditCard, Users, CalendarClock, Phone } from "lucide-react";
import SEOHead from "../components/SEOHead";
import { trackPageView } from "../utils/analytics";
import { klubOuvert } from "../config/dates";
import { prixDe, ABONNEMENT_MEMBRE } from "../config/tarifs";
import { PASS, lienWhatsApp } from "../config/pass";
import { TELEPHONE, TELEPHONE_LIEN } from "../config/contact";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
};

const messageWhatsApp = `Bonjour KLEAN, je souhaite réserver mon ${PASS.nom} (${PASS.coupesTotal} prestations – ${PASS.prix} €). Quand puis-je passer au salon pour le finaliser ?`;

// Un Pass par prestation, comme sur le dépliant : 13 fois le tarif standard pour 15 passages.
const passParPrestation = [
  "Coupe", "Taille et traçage de barbe courte", "Coupe + bouc moustache", "Taille et traçage de barbe longue",
  "Coupe + taille de barbe courte", "Tête rasée + taille de barbe courte", "Structure ciseaux",
  "Coupe + taille de barbe longue", "Tête rasée + taille de barbe longue",
  "Structure ciseaux + taille de barbe courte", "Structure ciseaux + taille de barbe longue",
].map((nom) => ({ nom, standard: prixDe(nom)?.standard })).filter((l) => l.standard)
  .map((l) => ({ ...l, valeur: l.standard * PASS.coupesTotal, prix: l.standard * PASS.coupesPayees }));

const Pass = () => {
  useEffect(() => {
    trackPageView("pass");
    // Lien direct vers l'abonnement (ex. /pass#klub depuis les horaires de l'accueil)
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 400);
    }
  }, []);

  const avantages = [
    { icon: Crown, titre: `${PASS.coupesTotal} prestations`, texte: `${PASS.coupesPayees} payées + ${PASS.coupesOffertes} offertes. Prestation plus chère le jour venu : vous réglez la différence.` },
    { icon: Users, titre: "Pour vous ou un proche", texte: "Les coupes du Pass peuvent aussi profiter à un proche, y compris votre enfant." },
    { icon: CalendarClock, titre: "Valable un an", texte: `Utilisable jusqu'au ${PASS.valableJusquau}.` },
  ];

  return (
    <div data-testid="pass-page" className="pt-24 bg-obsidian">
      <SEOHead page="pass" />

      <section className="section-spacing">
        <div className="section-container">
          <motion.div initial="initial" animate="animate" variants={fadeInUp} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Crown className="w-5 h-5 text-gold-500" />
              <span className="premium-label">Édition limitée à {PASS.quota} Pass</span>
            </div>
            <h1 className="font-cinzel font-bold text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-wide mb-4">
              {PASS.nom}
            </h1>
            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-cinzel font-bold text-6xl text-gold-400">{PASS.prix}€</span>
              <span className="text-neutral-400 uppercase tracking-wider">{PASS.coupesTotal} coupes</span>
            </div>
            <div className="gold-divider mb-8" />
            <p className="text-neutral-400 text-lg leading-relaxed mb-10">
              {PASS.coupesPayees} payées + {PASS.coupesOffertes} offertes, à utiliser toute l'année.
              En vente jusqu'au {PASS.venteJusquau} seulement.{" "}
              <Link to="/pass/conditions" className="text-gold-400 underline underline-offset-4">Voir les conditions de vente</Link>
            </p>
            <a
              href={lienWhatsApp(messageWhatsApp)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="pass-whatsapp-btn"
              className="btn-book inline-flex items-center gap-3"
            >
              <MessageCircle size={18} />
              <span>Réserver mon Pass sur WhatsApp</span>
            </a>
            <a href={TELEPHONE_LIEN} className="mt-6 flex items-center gap-2 text-neutral-500 hover:text-gold-400 transition-colors text-sm">
              <Phone size={16} />
              <span>Ou par téléphone : {TELEPHONE}</span>
            </a>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-charcoal">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-8">
            {avantages.map((a, i) => (
              <motion.div
                key={a.titre}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="service-card text-center py-12"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-gold-500/10 flex items-center justify-center">
                  <a.icon className="w-8 h-8 text-gold-500" />
                </div>
                <h2 className="font-decorative font-semibold text-xl text-white uppercase tracking-wide mb-4">{a.titre}</h2>
                <p className="text-neutral-500">{a.texte}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="pass-prestations" className="section-spacing bg-obsidian !pb-0">
        <div className="section-container max-w-3xl">
          <h2 className="font-decorative font-bold text-3xl sm:text-4xl text-white uppercase tracking-wide mb-4">Votre Pass, selon votre prestation</h2>
          <p className="text-neutral-400 mb-8">Choisissez celle que vous faites le plus souvent.</p>
          <table className="w-full text-left">
            <thead>
              <tr className="text-neutral-400 text-sm border-b border-gold-500/40">
                <th scope="col" className="font-medium py-3">Prestation</th>
                <th scope="col" className="font-medium py-3 pl-4 text-right">Valeur</th>
                <th scope="col" className="font-medium py-3 pl-4 text-right">Pass</th>
              </tr>
            </thead>
            <tbody>
              {passParPrestation.map((l) => (
                <tr key={l.nom} className="border-b border-white/10">
                  <th scope="row" className="font-normal text-neutral-200 py-4">{l.nom}</th>
                  <td className="text-neutral-400 py-4 pl-4 text-right">{l.valeur}</td>
                  <td className="font-cinzel font-bold text-xl text-gold-400 py-4 pl-4 text-right">{l.prix}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-neutral-400 text-sm mt-4">En euros TTC. Valeur : {PASS.coupesTotal} passages au tarif standard. Pass : {PASS.coupesPayees} passages au tarif standard.</p>
        </div>
      </section>

      <section className="section-spacing bg-obsidian">
        <div className="section-container max-w-3xl">
          <span className="premium-label mb-6 block">Paiement</span>
          <h2 className="font-decorative font-bold text-3xl sm:text-4xl text-white uppercase tracking-wide mb-8">
            Comment régler votre Pass
          </h2>
          <div className="space-y-6">
            <div className="flex items-start gap-5">
              <Banknote className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
              <div>
                <p className="text-white font-semibold">En espèces, au salon</p>
                <p className="text-neutral-500">11 Place du Plessis Saucourt, 91250 Tigery.</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <Landmark className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
              <div>
                <p className="text-white font-semibold">Par virement bancaire</p>
                <p className="text-neutral-500">Possible une fois votre Pass finalisé au salon.</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <Crown className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
              <div>
                <p className="text-white font-semibold">Réservez sur WhatsApp, finalisez au salon</p>
                <p className="text-neutral-500">Votre Pass est remis et activé au salon, après signature des conditions de vente et paiement.</p>
              </div>
            </div>
            <div className="flex items-start gap-5 opacity-60">
              <CreditCard className="w-6 h-6 text-neutral-500 shrink-0 mt-1" />
              <div>
                <p className="text-neutral-300 font-semibold">Paiement en ligne</p>
                <p className="text-neutral-500">Bientôt disponible.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Abonnement mensuel — contenu repris des affiches tarifaires (tarif membre 6 €/mois) */}
      <section id="klub" className="section-spacing bg-charcoal scroll-mt-24">
        <div className="section-container max-w-4xl">
          <span className="premium-label mb-6 block">Abonnement mensuel{klubOuvert() ? "" : " · ouverture le dimanche 3 janvier 2027"}</span>
          <h2 className="font-decorative font-bold text-3xl sm:text-4xl text-white uppercase tracking-wide mb-6">
            Membre KLEAN
          </h2>
          <p className="font-elegant italic font-light text-2xl text-gold-400 mb-8">{ABONNEMENT_MEMBRE}, le tarif membre toute l'année.</p>
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {[["Coupe", "Coupe"], ["Coupe + barbe courte", "Coupe + taille de barbe courte"], ["Taille de barbe longue", "Taille et traçage de barbe longue"]].map(([nom, cle]) => [nom, prixDe(cle)]).filter(([, l]) => l).map(([nom, { standard: std, membre: mbr }]) => (
              <div key={nom} className="service-price-card">
                <p className="text-neutral-300 mb-3">{nom}</p>
                <p><span className="text-neutral-500 line-through mr-3">{std}</span><span className="font-cinzel font-bold text-3xl text-gold-400">{mbr}</span></p>
              </div>
            ))}
          </div>
          <p className="text-neutral-400 leading-relaxed">
            Le tarif membre s'applique aux coupes, barbes et formules (voir la page Prestations). Les petites prestations, rasages et tarifs étudiants et enfants n'ont pas de tarif membre. Renseignez-vous au salon.
          </p>
          <p className="text-neutral-300 leading-relaxed mt-4">
            Le lundi et le mardi sont réservés aux membres à partir du 3 janvier 2027. 50 membres au maximum.{" "}
            <Link to="/klub/conditions" className="text-gold-400 underline underline-offset-4">Voir les conditions du Klub</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Pass;
