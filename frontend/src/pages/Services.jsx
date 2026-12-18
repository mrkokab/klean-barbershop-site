import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Crown } from "lucide-react";
import SEOHead from "../components/SEOHead";
import BookButton, { BOOKING_URL } from "../components/BookButton";
import { trackPageView } from "../utils/analytics";
import { sectionImages } from "../config/images";
import { grilles, majorations, TARIFS_DATE_EFFET, TARIFS_DATE_TEXTE, ABONNEMENT_MEMBRE } from "../config/tarifs";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
};

const services = {
  afro: [
    { name: "Braids / Tresses", price: "Sur devis", desc: "Tresses traditionnelles ou modernes" },
    { name: "Twists", price: "Sur devis", desc: "Twists deux brins ou trois brins" },
    { name: "Locks", price: "Sur devis", desc: "Entretien et création de locks" },
    { name: "Starter Locks", price: "Sur devis", desc: "Démarrage de vos locks" },
  ]
};

const GrilleTarifs = ({ grille, index }) => {
  const cols = grille.sansMembre ? null : (grille.colonnes || ["Standard", "Membre"]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 2) * 0.1, duration: 0.5 }}
      className="service-price-card min-w-0"
    >
      <div className="flex items-end justify-between gap-4 mb-4 pb-3 border-b border-gold-500/40">
        <h3 className="font-syne font-bold text-lg text-gold-400 uppercase tracking-widest">
          {grille.titre} {grille.sousTitre && <span className="text-neutral-500 text-xs normal-case tracking-normal font-normal">{grille.sousTitre}</span>}
        </h3>
        {cols && (
          <div className="flex gap-2 sm:gap-4 text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-500 shrink-0">
            <span className="w-12 sm:w-16 text-right">{cols[0]}</span>
            <span className="w-12 sm:w-16 text-right">{cols[1]}</span>
          </div>
        )}
      </div>
      <ul className="divide-y divide-white/5">
        {grille.lignes.map((l) => (
          <li key={l.nom} className="flex items-baseline justify-between gap-4 py-2">
            <span className="text-neutral-200 min-w-0">
              {l.nom}
              {l.detail && <span className="block text-neutral-600 text-xs">{l.detail}</span>}
            </span>
            {cols ? (
              <span className="flex gap-2 sm:gap-4 shrink-0">
                <span className="w-12 sm:w-16 text-right text-white font-semibold">{l.standard} €</span>
                <span className={"w-12 sm:w-16 text-right " + (grille.colonnes ? "text-white font-semibold" : "text-gold-400 font-semibold")}>{l.membre == null ? "—" : `${l.membre} €`}</span>
              </span>
            ) : (
              <span className="shrink-0 text-white font-semibold">{l.standard} €</span>
            )}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const Services = () => {
  // Track page view on mount
  useEffect(() => {
    trackPageView("services");
  }, []);
  const avantDateEffet = new Date() < TARIFS_DATE_EFFET;

  return (
    <div data-testid="services-page" className="pt-24 bg-obsidian">
      <SEOHead page="services" />
      
      {/* Hero */}
      <section className="section-spacing">
        <div className="section-container">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="max-w-3xl"
          >
            <span className="premium-label mb-6 block">Tarifs</span>
            
            <h1 className="font-syne font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-tighter mb-6">
              Nos <span className="gold-gradient-text">prestations</span>
            </h1>
            
            <div className="gold-divider mb-8" />
            
            <p className="text-neutral-400 text-lg leading-relaxed">
              Découvrez notre gamme complète de services pour un style impeccable. 
              Des coupes précises aux soins de la barbe, en passant par les coiffures afro.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grille tarifaire */}
      <section data-testid="tarifs-section" className="section-spacing bg-charcoal">
        <div className="section-container">
          <p className="text-neutral-400 mb-10 max-w-3xl">
            {avantDateEffet ? `Nouveaux tarifs en vigueur à partir du ${TARIFS_DATE_TEXTE}.` : `Tarifs en vigueur depuis le ${TARIFS_DATE_TEXTE}.`}{" "}
            Prix en euros TTC. Le tarif membre est réservé aux abonnés KLEAN ({ABONNEMENT_MEMBRE}) : renseignez-vous au salon.
          </p>
          <div className="grid lg:grid-cols-2 gap-8 [&>*]:min-w-0">
            {grilles.map((g, i) => (
              <GrilleTarifs key={g.titre} grille={g} index={i} />
            ))}
          </div>
          <div className="mt-12 service-price-card">
            <h3 className="font-syne font-bold text-lg text-gold-400 uppercase tracking-widest mb-4">Créneaux hors horaires</h3>
            <ul className="divide-y divide-white/5">
              {majorations.map((m) => (
                <li key={m.quand} className="flex items-baseline justify-between gap-4 py-2">
                  <span className="text-neutral-200">{m.quand}<span className="block text-neutral-600 text-xs">{m.note}</span></span>
                  <span className="shrink-0 text-gold-400 font-semibold">{m.montant}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-600 text-xs mt-4">S'ajoute au tarif standard ou membre. Réservation par téléphone. Aucune majoration si le retard vient du salon.</p>
          </div>
        </div>
      </section>

      {/* Afro Section */}
      <section data-testid="afro-section" className="section-spacing bg-obsidian">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="premium-label mb-6 block">Expertise afro</span>
            <h2 className="font-syne font-bold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight mb-6">
              Tresses & Locks
            </h2>
            <div className="gold-divider mx-auto mb-8" />
            <p className="text-neutral-400 max-w-2xl mx-auto">
              Les prix pour les coiffures afro varient selon la longueur et le style souhaité. 
              Contactez le salon pour un devis ou une consultation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.afro.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="service-card text-center py-12"
              >
                <h3 className="font-syne font-semibold text-xl text-white uppercase tracking-wide mb-3">
                  {service.name}
                </h3>
                <p className="text-neutral-600 text-sm mb-4">{service.desc}</p>
                <span className="text-gold-400 text-sm font-medium">{service.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VIP Experience */}
      <section data-testid="vip-preview-section" className="section-spacing bg-charcoal relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-500/20 to-transparent" />
        </div>
        
        <div className="section-container relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={sectionImages.vipExperience}
                  alt="Expérience KLEAN Exclusive"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Price badge */}
              <div className="absolute -bottom-6 -right-6 bg-gold-500 text-black p-8 text-center">
                <span className="font-syne font-bold text-4xl block">250€</span>
                <span className="text-sm uppercase tracking-widest opacity-80">3 heures</span>
              </div>
              
              {/* Decorative corner */}
              <div className="absolute -top-4 -left-4 w-20 h-20 border-l-2 border-t-2 border-gold-500/30" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Crown className="w-6 h-6 text-gold-500" />
                <span className="premium-label">Service premium</span>
              </div>
              
              <h2 className="font-syne font-bold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight mb-6 leading-[1.1]">
                Expérience
                <span className="block gold-gradient-text mt-2">KLEAN Exclusive</span>
              </h2>
              
              <div className="gold-divider mb-8" />
              
              <p className="text-neutral-400 leading-relaxed mb-8">
                Une expérience premium incluant coupe complète, soin de la barbe, 
                serviettes chaudes, huiles essentielles et massage du cuir chevelu.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Coupe et coiffage complets",
                  "Rasage et soin de barbe",
                  "Serviettes chaudes relaxantes",
                  "Huiles essentielles premium",
                  "Massage du cuir chevelu",
                  "Boisson offerte"
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 text-neutral-300"
                  >
                    <div className="w-2 h-2 bg-gold-500" />
                    {item}
                  </motion.li>
                ))}
              </ul>
              
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="services-vip-book-btn"
                className="btn-book inline-flex items-center gap-3"
              >
                <span>Réserver cette expérience</span>
                <ArrowRight size={18} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing bg-obsidian">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-syne font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4">
              Une question sur nos tarifs ?
            </h2>
            <p className="font-elegant text-xl text-gold-400 italic mb-10">
              Contactez-nous pour un devis personnalisé
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="services-cta-book-btn"
                className="btn-book inline-flex items-center justify-center gap-3"
              >
                <span>Réserver maintenant</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="tel:+33699393917"
                className="btn-secondary inline-flex items-center justify-center gap-3"
              >
                <span>Appeler le salon</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
