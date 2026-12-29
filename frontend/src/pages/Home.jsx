import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Scissors, 
  Award, 
  Sparkles, 
  ChevronRight,
  Star,
  Clock,
  MapPin,
  Instagram,
  Crown
} from "lucide-react";
import SEOHead from "../components/SEOHead";
import BookButton from "../components/BookButton";
import GoogleReviewsWidget from "../components/GoogleReviewsWidget";
import { trackPageView } from "../utils/analytics";
import { TARIFS_DATE_EFFET, TARIFS_DATE_TEXTE, prixDe } from "../config/tarifs";
import { INSTAGRAM_URL, TIKTOK_URL } from "../config/reseaux";
import IconeTikTok from "../components/IconeTikTok";
import { horairesGroupes } from "../config/horaires";
import { klubOuvert } from "../config/dates";
import SoireeUnAn from "../components/SoireeUnAn";
import { heroImages, sectionImages, ambianceImages } from "../config/images";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const Home = () => {
  // Track page view on mount
  useEffect(() => {
    trackPageView("home");
  }, []);

  return (
    <div data-testid="home-page" className="bg-obsidian">
      <SEOHead page="home" />
      
      {/* ==================== HERO SECTION ==================== */}
      {/* Lecture en zigzag : logo et menu, texte à gauche, puis le bouton en bas à droite */}
      <section
        data-testid="hero-section"
        className="hero-section relative min-h-screen flex items-end overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src={heroImages.main}
            alt="KLEAN Barbershop - Barbier Premium Tigery"
            fetchPriority="high"
            className="hero-photo w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="relative z-10 section-container w-full pt-32 pb-8 md:pb-16">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-16"
          >
            <div className="text-left">
              <motion.p variants={fadeInUp} className="text-[11px] md:text-xs uppercase tracking-[0.22em] text-gold-400 font-medium mb-4">
                Barbershop premium • Tigery (91)
              </motion.p>
              <motion.h1
                variants={fadeInUp}
                className="font-cinzel font-bold text-6xl min-[380px]:text-[4.25rem] sm:text-8xl lg:text-9xl text-white uppercase tracking-[0.04em] leading-[0.95] -ml-1"
              >
                KLEAN
              </motion.h1>
              <motion.p variants={fadeInUp} className="font-elegant text-2xl min-[380px]:text-[1.7rem] md:text-4xl text-gold-400 italic mt-2 md:mt-3">
                Wear your crown & Stay Klean
              </motion.p>
              <motion.p variants={fadeInUp} className="text-[#F4EFE4] text-base md:text-lg max-w-[20rem] md:max-w-md mt-3 leading-relaxed">
                Salon de coiffure Barbier, Afro & VIP HomeService. Avec & sans <span className="whitespace-nowrap">rendez-vous</span>
              </motion.p>
            </div>

            <motion.div variants={fadeInUp} className="self-end shrink-0">
              <BookButton source="hero" className="hero-cta">Prendre RDV</BookButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <SoireeUnAn />

      {/* ==================== OPENING HOURS SECTION ==================== */}
      <section data-testid="hours-section" className="ton-bronze py-16 md:py-24">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <div className="flex items-center gap-3 mb-4">
              <Clock size={24} className="text-gold-500" aria-hidden="true" />
              <h2 className="font-decorative font-bold text-2xl md:text-4xl ton-titre uppercase tracking-wide">
                Horaires du salon
              </h2>
            </div>
            <div className="gold-divider mb-10" />

            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {horairesGroupes.map((item) => (
                <li
                  key={item.jours}
                  className={item.klub
                    ? "p-5 bg-black/50 border border-gold-500/70"
                    : "col-span-2 lg:col-span-1 p-5 bg-black/25 border border-beige-200/20 flex lg:block items-center justify-between gap-4"}
                >
                  <span className="block text-gold-400 font-semibold">{item.jours}</span>
                  <span className="block ton-titre whitespace-nowrap lg:mt-1">{item.heures}</span>
                  {item.klub && (
                    <span className="mt-3 -mx-1 flex items-center gap-1 text-[11px] sm:text-xs text-gold-400 whitespace-nowrap">
                      <Crown size={13} aria-hidden="true" /> {klubOuvert() ? "Membres du Klub" : "Klub dès le 3 janv."}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {/* Zigzag : le texte à gauche, l'action en bas à droite */}
            <div data-testid="hours-klub-cta" className="mt-12 md:mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div className="max-w-xl">
                <p className="font-elegant italic text-2xl md:text-3xl ton-accent leading-snug">
                  Avec & sans rendez-vous. {klubOuvert() ? "Lundi et mardi réservés" : "À partir du 3 janvier, lundi et mardi réservés"} aux membres du KLUB of KLEAN.
                </p>
                <p className="ton-texte mt-4">Vous souhaitez profiter de cet avantage ? <Link to="/klub/conditions" className="ton-accent underline underline-offset-4">Voir les conditions</Link></p>
              </div>
              <div className="self-end text-right shrink-0">
                <Link to="/pass#klub" className="btn-book hero-cta inline-flex items-center gap-3">
                  <span>Devenir membre</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
                {!klubOuvert() && <p className="ton-texte text-sm mt-3">Ouverture le dimanche 3 janvier 2027</p>}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== INTRO SECTION ==================== */}
      <section data-testid="intro-section" className="ton-champagne py-20 md:py-28 relative">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="premium-label mb-6 block">Bienvenue</span>
              
              <h2 className="font-decorative font-bold text-3xl sm:text-4xl md:text-5xl ton-titre uppercase tracking-wide mb-8 leading-[1.1]">
                L'expérience barbier
                <span className="block ton-accent mt-2">Premium</span>
              </h2>
              
              <div className="gold-divider mb-8" />
              
              <p className="ton-texte leading-loose mb-6 text-base md:text-lg">
                KLEAN Barbershop est un salon premium situé à Tigery, dans l'Essonne. 
                Nous proposons des coupes modernes, des dégradés précis, des soins de barbe 
                ainsi que des coiffures afro comme les tresses, twists et locks.
              </p>
              
              <p className="ton-texte leading-loose mb-10">
                Notre objectif est d'offrir à chaque client une expérience de grooming complète 
                dans un cadre élégant et confortable.
              </p>
              
              <Link
                to="/a-propos"
                data-testid="intro-about-link"
                className="group inline-flex items-center gap-3 ton-accent transition-colors"
              >
                <span className="text-sm uppercase tracking-[0.2em]">Découvrir notre histoire</span>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  loading="lazy"
                  src={sectionImages.aboutBarbier}
                  alt="Barbier professionnel - Coupe homme Tigery"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border border-gold-500/20 -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 border-l border-t border-gold-500/30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== SERVICES SECTION ==================== */}
      <section data-testid="services-preview-section" className="ton-noir py-20 md:py-28 relative">
        <div className="section-container relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-14"
          >
            <span className="premium-label mb-6 block">Nos expertises</span>
            <h2 className="font-decorative font-bold text-3xl sm:text-4xl md:text-5xl ton-titre uppercase tracking-wide mb-6">
              Prestations
            </h2>
            <div className="gold-divider" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: "Coupes & Dégradés",
                desc: "Coupes classiques, dégradés précis et styles modernes réalisés avec expertise",
                icon: Scissors,
                price: new Date() < TARIFS_DATE_EFFET ? `Coupe ${prixDe("Coupe")?.standard}€ dès le ${TARIFS_DATE_TEXTE.replace(/ \d{4}$/, "")}` : `Coupe adulte ${prixDe("Coupe")?.standard}€`,
                duration: "40-50 min"
              },
              {
                title: "Barbe & Rasage",
                desc: "Rasage traditionnel, taille et soins de la barbe avec serviettes chaudes",
                icon: Award,
                price: new Date() < TARIFS_DATE_EFFET ? "Dès 15€ le 26 déc." : "À partir de 15€",
                duration: "20-60 min"
              },
              {
                title: "Tresses & Locks",
                desc: "Braids, twists, locks et coiffures afro par des experts",
                icon: Sparkles,
                price: "Sur devis",
                duration: "Variable"
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="service-card group"
              >
                <div className="flex items-start justify-between mb-6">
                  <service.icon className="w-10 h-10 text-gold-500 group-hover:scale-110 transition-transform duration-500" />
                  <span className="ton-accent font-cinzel font-bold text-xl">{service.price}</span>
                </div>
                
                <h3 className="font-decorative font-semibold text-xl ton-titre uppercase tracking-wide mb-3">
                  {service.title}
                </h3>
                
                <p className="ton-texte text-sm mb-6 leading-relaxed">{service.desc}</p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 ton-texte text-sm">
                    <Clock size={14} />
                    <span>{service.duration}</span>
                  </div>
                  <BookButton source={`services-${service.title}`} variant="secondary" size="small" className="!p-0 !border-0">
                    <span className="ton-accent text-sm uppercase tracking-wider">Réserver</span>
                  </BookButton>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="fin-zigzag mt-12"
          >
            <Link
              to="/prestations"
              data-testid="services-view-all-btn"
              className="btn-secondary inline-flex items-center gap-3"
            >
              <span>Voir tous les tarifs</span>
              <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ==================== GOOGLE REVIEWS WIDGET ==================== */}
      <GoogleReviewsWidget />

      {/* ==================== WHY US SECTION ==================== */}
      <section data-testid="why-us-section" className="ton-noir py-20 md:py-28">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  loading="lazy"
                  src={sectionImages.whyUsInterior}
                  alt="Dégradé réalisé au salon KLEAN à Tigery"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative frame */}
              <div className="absolute -top-6 -left-6 w-full h-full border border-gold-500/20 -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <span className="premium-label mb-6 block">Notre différence</span>
              
              <h2 className="font-decorative font-bold text-3xl sm:text-4xl md:text-5xl ton-titre uppercase tracking-wide mb-8 leading-[1.1]">
                Pourquoi choisir
                <span className="block ton-accent mt-2">KLEAN ?</span>
              </h2>
              
              <div className="gold-divider mb-8" />

              <p className="ton-texte leading-relaxed mb-4">
                Nous suivons les tendances et formons nos équipes pour répondre aux meilleures attentes.
              </p>
              <p className="font-elegant italic font-light text-2xl ton-accent mb-10">
                Entre nouveautés et tradition, nous nous adaptons à vous.
              </p>

              <div className="space-y-6">
                {[
                  "Dégradés nets, coupes actuelles et classiques maîtrisées",
                  "Expertise cheveux afro & caucasiens",
                  "Salon élégant et ambiance premium",
                  "Attention aux détails",
                  "Service professionnel",
                  "Réservation simple"
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-3 h-3 shrink-0 bg-gold-500 group-hover:scale-125 transition-transform" />
                    <span className="ton-texte group- transition-colors">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== AMBIANCE SECTION ==================== */}
      <section data-testid="ambiance-section" className="ton-champagne py-20 md:py-28">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mb-14"
          >
            <span className="premium-label mb-6 block">Une expérience unique</span>
            <h2 className="font-decorative font-bold text-3xl sm:text-4xl md:text-5xl ton-titre uppercase tracking-wide mb-6">
              L'ambiance KLEAN
            </h2>
            <div className="gold-divider mb-10" />
            <p className="ton-texte text-lg leading-loose">
              Murs sobres élégants, détails dorés raffinés, éclairage chaleureux et fauteuils 
              de barbier haut de gamme créent une atmosphère moderne et luxueuse.
            </p>
          </motion.div>

          {/* Premium image grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {ambianceImages.map((img, index) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`gallery-item aspect-square ${
                  img.size === 'large' ? 'col-span-2 row-span-2' : 
                  img.size === 'wide' ? 'col-span-2 md:!aspect-[2.06]' : ''
                } overflow-hidden cursor-pointer`}
              >
                <img
                  loading="lazy"
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INSTAGRAM SECTION ==================== */}
      <section data-testid="instagram-section" className="ton-bronze py-16 md:py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <div className="flex items-center gap-3 mb-4">
              <Instagram size={28} className="text-gold-500" />
            </div>
            
            <h2 className="font-decorative font-bold text-2xl md:text-3xl ton-titre uppercase tracking-wide mb-4">
              Voir nos coupes en vidéo
            </h2>
            
            <div className="gold-divider mb-8" />
            
            <p className="ton-texte mb-8 leading-relaxed">
              Découvrez nos dernières réalisations, dégradés, tresses et coiffures afro sur Instagram et TikTok.
            </p>
            
            <div className="flex flex-col sm:flex-row items-end sm:justify-end gap-4">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" data-testid="instagram-cta-btn" className="btn-secondary inline-flex items-center justify-center gap-3">
                <Instagram size={18} />
                <span>Instagram</span>
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" data-testid="tiktok-cta-btn" className="btn-secondary inline-flex items-center justify-center gap-3">
                <IconeTikTok size={18} />
                <span>TikTok</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== GOOGLE MAPS SECTION ==================== */}
      <section data-testid="maps-section" className="ton-noir py-16 md:py-24">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <MapPin size={24} className="text-gold-500" />
              <h2 className="font-decorative font-bold text-2xl md:text-3xl ton-titre uppercase tracking-wide">
                Nous trouver
              </h2>
            </div>
            <div className="gold-divider mb-6" />
            <p className="ton-texte">
              11 Place du Plessis Saucourt, 91250 Tigery
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden border border-white/10"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2638.3!2d2.5114!3d48.6447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e5e3c8e4d8c5e7%3A0x123456789abcdef!2s11%20Place%20du%20Plessis%20Saucourt%2C%2091250%20Tigery!5e0!3m2!1sfr!2sfr!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="KLEAN Barbershop - Localisation"
              className="w-full h-[300px] md:h-[400px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="fin-zigzag mt-8"
          >
            <a
              href="https://maps.google.com/?q=11+Place+du+Plessis+Saucourt+91250+Tigery+France"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 ton-accent transition-colors text-sm uppercase tracking-wider"
            >
              <span>Ouvrir dans Google Maps</span>
              <ChevronRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section data-testid="cta-section" className="ton-champagne py-20 md:py-28 relative overflow-hidden">
        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <span className="premium-label mb-6 block">Prêt ?</span>
            
            <h2 className="font-decorative font-bold text-3xl sm:text-4xl md:text-5xl ton-titre uppercase tracking-wide mb-4">
              Prêt pour une coupe
            </h2>
            <p className="font-elegant text-2xl md:text-3xl ton-accent italic mb-10">
              propre et stylée ?
            </p>
            
            <div className="fin-zigzag">
              <BookButton source="cta-home" className="hero-cta bouton-noir">Prendre RDV</BookButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
