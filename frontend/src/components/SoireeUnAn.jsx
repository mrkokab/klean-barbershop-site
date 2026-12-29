import { MapPin } from "lucide-react";
import { soireeAVenir } from "../config/dates";
import { TELEPHONE, TELEPHONE_LIEN } from "../config/contact";

// Textes repris du flyer « 1 AN ». Le bloc disparaît tout seul le 30 décembre à 22 h.
const SoireeUnAn = () => {
  if (!soireeAVenir()) return null;
  return (
    <section data-testid="soiree-1-an" className="ton-champagne py-16 md:py-20">
      <div className="section-container">
        <span className="premium-label mb-4 block">Soirée anniversaire & Gala</span>
        <h2 className="font-cinzel font-bold text-5xl md:text-7xl ton-titre leading-none">1 an</h2>
        <p className="font-cinzel font-semibold text-xl md:text-3xl ton-titre mt-4">Mercredi 30 décembre, <span className="whitespace-nowrap">18h – 22h</span></p>
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 mt-8">
          <p className="ton-texte text-lg leading-relaxed">
            Un an déjà. Nous vous ouvrons les portes de KLEAN pour une soirée de célébration. Entrée libre : buffet, boissons et PlayStation.
          </p>
          <div className="border-t md:border-t-0 md:border-l border-black/25 pt-6 md:pt-0 md:pl-8">
            <p className="ton-titre font-semibold text-lg">Nouvelle clientèle : −10 % sur votre première visite</p>
            <p className="ton-texte mt-2">Le 30 décembre uniquement, sur remise du flyer « 1 an » en bon état.</p>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-end gap-3 text-right">
          <a href="https://maps.google.com/?q=11+Place+du+Plessis+Saucourt+91250+Tigery+France" target="_blank" rel="noopener noreferrer" className="btn-book hero-cta bouton-noir inline-flex items-center gap-3">
            <MapPin size={18} aria-hidden="true" /> <span>Venir au salon</span>
          </a>
          <p className="ton-texte text-sm">11 place du Plessis Saucourt, 91250 Tigery<br /><a href={TELEPHONE_LIEN} className="whitespace-nowrap underline underline-offset-4">{TELEPHONE}</a></p>
        </div>
      </div>
    </section>
  );
};

export default SoireeUnAn;
