import { useState } from "react";
import { Link } from "react-router-dom";
import BookButton from "./BookButton";
import { KLEAN_IMAGES } from "../config/images";
import { prixDe, TARIFS_DATE_TEXTE } from "../config/tarifs";

// Prix lus dans src/content/tarifs.json (back-office). Une ligne introuvable n'est pas affichée.
const styles = [
  {
    cle: "Coupe", photo: KLEAN_IMAGES.taper1, alt: "Taper fade réalisé au salon KLEAN",
    lignes: [["Coupe", "Coupe"], ["Coupe + bouc moustache", "Coupe + bouc moustache"], ["Structure ciseaux", "Structure ciseaux"], ["Premium transformation", "Premium transformation"]],
  },
  {
    cle: "Barbe", photo: KLEAN_IMAGES.barbe1, alt: "Rasage traditionnel au rasoir au salon KLEAN",
    lignes: [["Barbe courte", "Taille et traçage de barbe courte"], ["Barbe longue", "Taille et traçage de barbe longue"], ["Coupe + barbe courte", "Coupe + taille de barbe courte"], ["Coupe + barbe longue", "Coupe + taille de barbe longue"]],
  },
  {
    cle: "Tresses & locks", photo: KLEAN_IMAGES.nattes1, alt: "Tresses plaquées réalisées au salon KLEAN",
    devis: ["Braids & tresses", "Twists", "Locks, création et entretien"],
  },
];

const WHATSAPP = `https://wa.me/33699393917?text=${encodeURIComponent("Bonjour KLEAN, je souhaite un devis pour des tresses ou des locks. Voici le modèle, la longueur de mes cheveux et mes disponibilités :")}`;

const ChoixStyle = () => {
  const [i, setI] = useState(0);
  const actif = styles[i];
  const clavier = (e) => {
    const pas = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!pas) return;
    e.preventDefault();
    const n = (i + pas + styles.length) % styles.length;
    setI(n);
    e.currentTarget.querySelectorAll('[role="tab"]')[n].focus();
  };

  return (
    <section data-testid="choix-style" className="bg-charcoal border-y border-white/5">
      <div className="grid lg:grid-cols-2">
        <div className="relative h-[52svh] lg:h-auto lg:min-h-[720px] overflow-hidden">
          {styles.map((s, n) => (
            <img key={s.cle} src={s.photo} alt={n === i ? s.alt : ""} aria-hidden={n !== i} loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover object-[center_25%] transition-all duration-1000 motion-reduce:transition-none ${n === i ? "opacity-100 scale-100" : "opacity-0 scale-105"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent lg:bg-gradient-to-l" />
        </div>

        <div className="px-6 md:px-12 lg:px-16 py-14 lg:py-24 flex flex-col justify-center">
          <h2 className="font-decorative font-bold text-3xl md:text-4xl text-white uppercase tracking-wide mb-8">Votre style</h2>
          <div role="tablist" aria-label="Type de prestation" onKeyDown={clavier} className="flex gap-6 border-b border-white/10 mb-8 overflow-x-auto">
            {styles.map((s, n) => (
              <button key={s.cle} type="button" role="tab" id={`style-${n}`} aria-selected={n === i} aria-controls="style-panneau" tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}
                className={`pb-4 whitespace-nowrap text-sm uppercase tracking-[0.15em] border-b -mb-px transition-colors ${n === i ? "text-gold-400 border-gold-500" : "text-neutral-400 border-transparent hover:text-white"}`}>
                {s.cle}
              </button>
            ))}
          </div>

          <div id="style-panneau" role="tabpanel" aria-labelledby={`style-${i}`} className="lg:min-h-[300px]">
            {actif.devis ? (
              <>
                <ul>
                  {actif.devis.map((nom) => (
                    <li key={nom} className="flex justify-between py-4 border-b border-white/5 text-neutral-200"><span>{nom}</span><span className="text-gold-400">Sur devis</span></li>
                  ))}
                </ul>
                <p className="text-neutral-400 text-sm mt-6">Envoyez une photo du modèle et la longueur de vos cheveux sur WhatsApp.</p>
              </>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                    <th className="text-left font-normal pb-2"><span className="sr-only">Prestation</span></th>
                    <th className="text-right font-normal pb-2 w-20">Standard</th>
                    <th className="text-right font-normal pb-2 w-20">Klub</th>
                  </tr>
                </thead>
                <tbody>
                  {actif.lignes.map(([nom, cle]) => {
                    const p = prixDe(cle);
                    return p && (
                      <tr key={nom} className="border-b border-white/5">
                        <td className="py-4 text-neutral-200">{nom}</td>
                        <td className="py-4 text-right font-cinzel text-xl text-white">{p.standard}</td>
                        <td className="py-4 text-right font-cinzel text-xl text-gold-400">{p.membre ?? "–"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          <p className="text-neutral-500 text-xs mt-6">Prix en euros TTC, en vigueur au {TARIFS_DATE_TEXTE}.</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 mt-8">
            {actif.devis
              ? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-book inline-flex items-center justify-center">Demander un devis</a>
              : <BookButton source={`style-${actif.cle}`}>Réserver</BookButton>}
            <Link to="/prestations" className="text-gold-400 text-sm underline underline-offset-8 decoration-gold-500/40 hover:decoration-gold-400">Tous les tarifs</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChoixStyle;
