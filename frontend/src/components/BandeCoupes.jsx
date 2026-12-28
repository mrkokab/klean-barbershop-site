import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { INSTAGRAM_URL, TIKTOK_URL } from "../config/reseaux";
import { KLEAN_IMAGES } from "../config/images";

const coupes = [
  [KLEAN_IMAGES.degradeEspagnol, "Dégradé espagnol"],
  [KLEAN_IMAGES.nattes1, "Tresses plaquées"],
  [KLEAN_IMAGES.taper1, "Taper fade"],
  [KLEAN_IMAGES.contour, "Contours & twists"],
  [KLEAN_IMAGES.degrade1, "Dégradé classique"],
  [KLEAN_IMAGES.taper2, "Taper & finitions"],
];

// Défilement natif : au doigt, à la molette, au clavier ou avec les flèches.
const BandeCoupes = () => {
  const bande = useRef(null);
  const avancer = (sens) => {
    const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bande.current.scrollBy({ left: sens * bande.current.clientWidth * 0.7, behavior: doux ? "smooth" : "auto" });
  };
  const bouton = "w-12 h-12 border border-gold-500/40 text-gold-400 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors";

  return (
    <section data-testid="bande-coupes" className="bg-obsidian py-20 lg:py-28">
      <div className="section-container flex items-end justify-between gap-6 mb-10">
        <h2 className="font-decorative font-bold text-3xl md:text-4xl text-white uppercase tracking-wide">Les coupes</h2>
        <div className="flex gap-3">
          <button type="button" className={bouton} onClick={() => avancer(-1)} aria-label="Coupes précédentes"><ChevronLeft size={20} /></button>
          <button type="button" className={bouton} onClick={() => avancer(1)} aria-label="Coupes suivantes"><ChevronRight size={20} /></button>
        </div>
      </div>
      <ul ref={bande} tabIndex={0} aria-label="Photos de coupes réalisées au salon" className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 md:px-12 lg:px-16 scroll-px-6 md:scroll-px-12 lg:scroll-px-16 pb-4">
        {coupes.map(([src, nom]) => (
          <li key={nom} className="snap-start shrink-0 w-[74vw] sm:w-[44vw] lg:w-[27vw] max-w-[440px] group">
            <div className="aspect-[4/5] overflow-hidden">
              <img src={src} alt={nom} loading="lazy" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 motion-reduce:transform-none" />
            </div>
            <p className="mt-4 text-neutral-300 text-sm">{nom}</p>
          </li>
        ))}
      </ul>
      <div className="section-container mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <Link to="/galerie" className="text-gold-400 underline underline-offset-8 decoration-gold-500/40">Toute la galerie</Link>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-gold-400 underline underline-offset-8 decoration-gold-500/40">Instagram</a>
        <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="text-gold-400 underline underline-offset-8 decoration-gold-500/40">TikTok</a>
      </div>
    </section>
  );
};

export default BandeCoupes;
