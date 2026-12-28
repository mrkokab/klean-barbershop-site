import { motion } from "framer-motion";
import BookButton from "./BookButton";
import { heroImages } from "../config/images";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
};
const staggerContainer = { animate: { transition: { staggerChildren: 0.15 } } };

// Accueil validé par Mr K le 28/12/2026 : lecture en zigzag, bouton en bas à droite.
const HeroAccueil = () => (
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
);

export default HeroAccueil;
