import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SEOHead from "../components/SEOHead";
import BookButton, { BOOKING_URL } from "../components/BookButton";
import { trackPageView } from "../utils/analytics";
import CarteKlub from "../components/CarteKlub";
import { TELEPHONE_LIEN } from "../config/contact";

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

const Services = () => {
  // Track page view on mount
  useEffect(() => {
    trackPageView("services");
  }, []);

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
            
            <h1 className="font-cinzel font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-wide mb-6">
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

      {/* Carte des prix interactive */}
      <section data-testid="tarifs-section" className="section-spacing bg-charcoal">
        <div className="section-container">
          <CarteKlub />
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
            <h2 className="font-decorative font-bold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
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
                <h3 className="font-decorative font-semibold text-xl text-white uppercase tracking-wide mb-3">
                  {service.name}
                </h3>
                <p className="text-neutral-600 text-sm mb-4">{service.desc}</p>
                <span className="text-gold-400 text-sm font-medium">{service.price}</span>
              </motion.div>
            ))}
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
            <h2 className="font-decorative font-bold text-3xl sm:text-4xl text-white uppercase tracking-wide mb-4">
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
                href={TELEPHONE_LIEN}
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
