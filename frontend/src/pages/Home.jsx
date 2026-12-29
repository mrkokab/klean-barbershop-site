import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Crown } from "lucide-react";
import SEOHead from "../components/SEOHead";
import BookButton from "../components/BookButton";
import GoogleReviewsWidget from "../components/GoogleReviewsWidget";
import HeroAccueil from "../components/HeroAccueil";
import VideosTikTok from "../components/VideosTikTok";
import ChoixStyle from "../components/ChoixStyle";
import BandeCoupes from "../components/BandeCoupes";
import ServiceDomicile from "../components/ServiceDomicile";
import MonogrammeKK from "../components/MonogrammeKK";
import { trackPageView } from "../utils/analytics";
import { ABONNEMENT_MEMBRE } from "../config/tarifs";
import { horaires, horairesExtra } from "../config/horaires";
import { KLEAN_IMAGES } from "../config/images";

const Home = () => {
  useEffect(() => { trackPageView("home"); }, []);

  return (
    <div data-testid="home-page" className="bg-obsidian">
      <SEOHead page="home" />
      <HeroAccueil />
      <ChoixStyle />
      <BandeCoupes />
      <VideosTikTok />

      {/* Le Klub : papier beige, comme la carte des prix */}
      <section data-testid="klub-section" className="relative overflow-hidden bg-[#EFE7D6] text-neutral-900">
        <MonogrammeKK title="" className="absolute -right-16 top-1/2 -translate-y-1/2 w-[420px] lg:w-[620px] text-black/[0.05]" />
        <div className="section-container relative py-20 lg:py-28 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-end">
          <div>
            <h2 className="font-decorative font-bold text-3xl md:text-5xl uppercase tracking-wide">Le Klub of KLEAN</h2>
            <p className="mt-6 text-lg text-neutral-700 max-w-xl leading-relaxed">
              Le tarif membre sur les coupes, les barbes et les formules. Le lundi et le mardi sont réservés aux membres, sauf en période événementielle : les réservations sont alors ouvertes à tous.
              <Link to="/klub/conditions" className="block mt-3 text-[#7A5C12] underline underline-offset-4">Pour plus d'infos, cliquez ici</Link>
            </p>
          </div>
          <div className="lg:text-right">
            <p className="font-cinzel text-4xl text-[#7A5C12]">{ABONNEMENT_MEMBRE}</p>
            <p className="text-neutral-600 text-sm mt-2">À partir du dimanche 3 janvier 2027, au salon.</p>
            <Link to="/pass#klub" className="mt-8 inline-flex items-center justify-center bg-neutral-900 text-[#EFE7D6] px-8 py-4 text-sm uppercase tracking-[0.18em] hover:bg-[#7A5C12] transition-colors">Découvrir le Klub</Link>
          </div>
        </div>
      </section>

      <ServiceDomicile />
      <GoogleReviewsWidget />

      {/* Le salon : photo, horaires et adresse réunis */}
      <section data-testid="hours-section" className="bg-charcoal border-t border-white/5">
        <div className="grid lg:grid-cols-2">
          <img src={KLEAN_IMAGES.interieur} alt="Intérieur du salon KLEAN à Tigery" loading="lazy" className="w-full h-[46svh] lg:h-full object-cover" />
          <div className="px-6 md:px-12 lg:px-16 py-16 lg:py-24">
            <h2 className="font-decorative font-bold text-3xl md:text-4xl text-white uppercase tracking-wide mb-3">Le salon</h2>
            <p className="text-neutral-300 mb-8">11 Place du Plessis Saucourt, 91250 Tigery</p>
            <ul>
              {horaires.map((h) => (
                <li key={h.day} className="flex items-center justify-between gap-4 py-3 border-b border-white/5">
                  <span className="text-neutral-200 flex flex-wrap items-center gap-x-3">{h.day}
                    {h.klub && <span className="inline-flex items-center gap-1 text-xs text-gold-400"><Crown size={12} aria-hidden="true" /> Membres du Klub</span>}
                  </span>
                  <span className="text-white whitespace-nowrap">{h.hours}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-400 text-sm mt-4">{horairesExtra}</p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 mt-10">
              <BookButton source="salon">Réserver</BookButton>
              <a href="https://maps.google.com/?q=11+Place+du+Plessis+Saucourt+91250+Tigery+France" target="_blank" rel="noopener noreferrer" className="text-gold-400 text-sm underline underline-offset-8 decoration-gold-500/40">Itinéraire</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
