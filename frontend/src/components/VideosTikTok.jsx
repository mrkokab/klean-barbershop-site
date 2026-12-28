import { Play } from "lucide-react";
import IconeTikTok from "./IconeTikTok";
import { TIKTOK_URL } from "../config/reseaux";
import { trackEvent } from "../utils/analytics";

// Chiffres relevés dans TikTok Studio le 28/12/2026 et arrondis vers le bas. Vidéos publiques uniquement.
const videos = [
  ["7675068439857319200", "coupe", "En mode Savage", "74 000 vues"],
  ["7610508459578084630", "contours", "Ton barber rate tes contours ?", "15 000 vues"],
  ["7618206660330310934", "client", "Le client perspicace", "8 900 vues"],
  ["7692997926573935904", "locks", "Locks : crochet ou twist ?", "6 100 vues"],
];

// Simples liens : TikTok ne reçoit rien tant que le visiteur ne clique pas.
const VideosTikTok = () => (
  <section data-testid="videos-tiktok" className="py-20 lg:py-28" style={{ background: "linear-gradient(180deg, #3A3127 0%, #2B241C 100%)" }}>
    <div className="section-container">
      <h2 className="font-decorative font-bold text-3xl md:text-4xl text-[#F4EFE4] uppercase tracking-wide mb-10">Vu sur TikTok</h2>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {videos.map(([id, image, titre, vues]) => (
          <li key={id}>
            <a href={`${TIKTOK_URL}/video/${id}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("video-tiktok", { id })} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img src={`/images/tiktok/${image}.webp`} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none" />
                <span className="absolute left-3 bottom-3 inline-flex items-center gap-2 bg-black/75 text-white text-sm font-semibold px-3 py-1.5">
                  <Play size={14} fill="currentColor" aria-hidden="true" /> {vues}
                </span>
              </div>
              <p className="mt-3 text-[#F4EFE4] text-sm md:text-base group-hover:underline underline-offset-4">{titre}</p>
            </a>
          </li>
        ))}
      </ul>
      <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-3 text-gold-400 underline underline-offset-8 decoration-gold-500/40">
        <IconeTikTok size={18} /> Toutes nos vidéos
      </a>
    </div>
  </section>
);

export default VideosTikTok;
