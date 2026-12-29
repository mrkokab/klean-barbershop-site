import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BOOKING_URL } from "../config/booking";
import MonogrammeKK from "./MonogrammeKK";
import { PASS } from "../config/pass";
import { grilles, majorations, homeService, prixDe, ABONNEMENT_MEMBRE, TARIFS_DATE_EFFET, TARIFS_DATE_TEXTE } from "../config/tarifs";

// Carte des prix « pliée en 4 » : papier beige, encre noire, accents or. Prix sans symbole (mention TTC en euros en pied de carte).
const VOLETS = ["Bienvenue", "Home Service & Klub", "Pass annuel", "Tarifs", "Étudiants & enfants"];

const Ligne = ({ nom, detail, a, b }) => (
  <li className="flex items-baseline gap-3 py-1.5">
    <span className="min-w-0">
      <span className="text-[15px] text-neutral-900">{nom}</span>
      {detail && <span className="block text-[11px] text-neutral-500 italic">{detail}</span>}
    </span>
    <span className="flex-1 border-b border-dotted border-neutral-400/70 translate-y-[-4px] min-w-[16px]" />
    <span className="font-cinzel font-semibold text-neutral-900 min-w-[2rem] text-right whitespace-nowrap">{a}</span>
    {b !== undefined && <span className="font-cinzel font-semibold text-gold-700 w-8 text-right">{b ?? "—"}</span>}
  </li>
);

const Rubrique = ({ titre, sous, cols, children }) => (
  <div className="mb-6 break-inside-avoid">
    <div className="flex items-end gap-3 border-b border-gold-700/60 pb-1 mb-2">
      <h3 className="font-decorative text-[15px] tracking-[0.2em] uppercase text-gold-700 flex-1">
        {titre} {sous && <span className="font-montserrat normal-case tracking-normal text-[11px] text-neutral-500">{sous}</span>}
      </h3>
      {cols && cols.map((c) => (
        <span key={c} className="text-[9px] tracking-[0.15em] uppercase text-neutral-500 w-8 text-right">{c}</span>
      ))}
    </div>
    <ul>{children}</ul>
  </div>
);

const Couverture = ({ aller }) => (
  <div className="h-full flex flex-col items-center justify-center text-center px-6">
    <MonogrammeKK className="w-28 text-gold-700 mb-8" />
    <p className="font-cinzel text-5xl sm:text-6xl tracking-[0.25em] text-neutral-900 pl-[0.25em]">KLEAN</p>
    <p className="mt-5 leading-tight">
      <span className="block font-elegant italic font-light text-xl sm:text-2xl text-neutral-800">Welcome to the</span>
      <span className="font-cinzel text-2xl sm:text-3xl tracking-[0.2em] text-gold-700">KLUB</span>
      <span className="font-elegant italic font-light text-xl sm:text-2xl text-neutral-800 mx-3">of</span>
      <span className="font-cinzel text-2xl sm:text-3xl tracking-[0.2em] text-gold-700">KLEAN</span>
    </p>
    <div className="w-12 h-px bg-gold-700 my-8" />
    <nav className="space-y-2">
      {VOLETS.slice(1).map((v, i) => (
        <button key={v} onClick={() => aller(i + 1)} className="block mx-auto text-[11px] tracking-[0.3em] uppercase text-neutral-700 hover:text-gold-700 transition-colors">
          <span className="font-cinzel text-gold-700 mr-3">{["I", "II", "III", "IV"][i]}</span>{v}
        </button>
      ))}
    </nav>
    <p className="font-cinzel text-[10px] tracking-[0.4em] text-neutral-500 mt-10">WEAR YOUR CROWN · STAY KLEAN</p>
  </div>
);

const VoletHomeClub = () => (
  <div className="grid sm:grid-cols-2 gap-x-10">
    <div>
      <Rubrique titre="Home Service" sous="à domicile">
        <li className="text-[13px] text-neutral-700 py-1">{homeService.base}, plus le déplacement :</li>
        {homeService.deplacements.map((d) => <Ligne key={d.quand} nom={d.quand} a={`+ ${d.montant}`} />)}
      </Rubrique>
      <p className="text-[12px] text-neutral-500 italic mb-6">Sur rendez-vous, par téléphone ou WhatsApp.</p>
    </div>
    <div>
      <Rubrique titre="Le Klub" sous="abonnement mensuel">
        <Ligne nom="Abonnement membre" detail="Tarif membre sur coupes, barbes et formules" a={String(ABONNEMENT_MEMBRE).replace(/[^0-9,.]/g, "") || ABONNEMENT_MEMBRE} />
        <li className="text-[11px] text-neutral-500 italic pb-2">par mois</li>
      </Rubrique>
      <Rubrique titre="Exemples" cols={["Std", "Mbr"]}>
        {[["Coupe", "Coupe"], ["Coupe + barbe courte", "Coupe + taille de barbe courte"], ["Structure ciseaux", "Structure ciseaux"]].map(([label, nom]) => {
          const l = prixDe(nom);
          return l ? <Ligne key={nom} nom={label} a={l.standard} b={l.membre} /> : null;
        })}
      </Rubrique>
    </div>
  </div>
);

const VoletPass = () => (
  <div className="h-full flex flex-col items-center justify-center text-center px-4">
    <p className="text-[10px] tracking-[0.4em] uppercase text-neutral-500 mb-3">Édition limitée · {PASS.quota} Pass</p>
    <h3 className="font-decorative text-3xl tracking-[0.15em] uppercase text-neutral-900">Pass annuel</h3>
    <p className="font-cinzel text-6xl text-gold-700 my-6">{PASS.prix}</p>
    <p className="text-neutral-800">{PASS.coupesTotal} prestations : {PASS.coupesPayees} réglées, {PASS.coupesOffertes} offertes</p>
    <p className="text-[13px] text-neutral-600 mt-2">Pour la coupe ou la barbe courte · autres prestations sur la page du Pass</p>
    <p className="text-[13px] text-neutral-600">Valable jusqu'au {PASS.valableJusquau} · en vente jusqu'au {PASS.venteJusquau}</p>
    <Link to="/pass" className="mt-8 text-[11px] tracking-[0.3em] uppercase text-gold-700 border-b border-gold-700 pb-1 hover:text-neutral-900 hover:border-neutral-900 transition-colors">
      Découvrir le Pass
    </Link>
  </div>
);

const VoletTarifs = ({ groupe }) => (
  <div className="sm:columns-2 gap-x-10">
    {grilles.filter((g) => (groupe === "jeunes") === g.jeunes).map((g) => {
      const cols = g.sansMembre ? null : (g.colonnes ? ["Tond.", "Trad."] : ["Std", "Mbr"]);
      return (
        <Rubrique key={g.titre} titre={g.titre} sous={g.sousTitre} cols={cols}>
          {[...g.lignes].sort((x, y) => y.standard - x.standard).map((l) => (
            <Ligne key={l.nom} nom={l.nom} detail={l.detail} a={l.standard} b={cols ? l.membre : undefined} />
          ))}
        </Rubrique>
      );
    })}
    {groupe !== "jeunes" && (
      <Rubrique titre="Hors horaires">
        {majorations.map((m) => <Ligne key={m.quand} nom={m.quand} detail={m.note} a={m.montant} />)}
      </Rubrique>
    )}
  </div>
);

const CarteKlub = () => {
  const [page, setPage] = useState(0);
  const [sens, setSens] = useState(1);
  const haut = useRef(null);
  const aller = useCallback((p) => {
    if (p < 0 || p >= VOLETS.length) return;
    setSens(p > page ? 1 : -1);
    setPage(p);
    // Sur mobile, revenir en haut de la carte si on l'a quittée en lisant un long volet
    const top = haut.current && haut.current.getBoundingClientRect().top;
    if (top !== null && top < 0) haut.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [page]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") aller(page + 1);
      if (e.key === "ArrowLeft") aller(page - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, aller]);

  const contenu = [<Couverture aller={aller} />, <VoletHomeClub />, <VoletPass />, <VoletTarifs groupe="adultes" />, <VoletTarifs groupe="jeunes" />][page];
  const avant = new Date() < TARIFS_DATE_EFFET;

  return (
    <div data-testid="carte-klub" ref={haut} className="max-w-4xl mx-auto scroll-mt-24">
      <div className="relative" style={{ perspective: 1800 }}>
        <AnimatePresence mode="wait" custom={sens} initial={false}>
          <motion.div
            key={page}
            custom={sens}
            initial={(d) => ({ rotateY: d > 0 ? 70 : -70, opacity: 0 })}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={(d) => ({ rotateY: d > 0 ? -70 : 70, opacity: 0 })}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ transformOrigin: sens > 0 ? "left center" : "right center" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) aller(page + 1);
              else if (info.offset.x > 60) aller(page - 1);
            }}
            className="bg-beige-100 text-neutral-900 shadow-2xl shadow-black/60 border border-gold-700/40 min-h-[560px] sm:min-h-[620px] p-6 sm:p-10 relative cursor-grab active:cursor-grabbing select-none"
          >
            <div className="absolute inset-2 sm:inset-3 border border-gold-700/30 pointer-events-none" />
            {page > 0 && <MonogrammeKK className="absolute right-6 bottom-6 w-40 sm:w-56 text-neutral-900 opacity-[0.04] pointer-events-none" title="" />}
            {page > 0 && (
              <p className="text-center text-[10px] tracking-[0.4em] uppercase text-gold-700 mb-6">
                <span className="font-cinzel">{["", "I", "II", "III", "IV"][page]}</span> · {VOLETS[page]}
              </p>
            )}
            {contenu}
            {page > 0 && (
              <p className="text-center text-[10px] text-neutral-500 mt-6">
                Prix en euros, toutes taxes comprises{avant ? ` · en vigueur au ${TARIFS_DATE_TEXTE}` : ""}.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between mt-6">
        <button onClick={() => aller(page - 1)} disabled={page === 0} aria-label="Volet précédent"
          className="w-11 h-11 flex items-center justify-center border border-gold-500/40 text-gold-400 disabled:opacity-20 hover:bg-gold-500 hover:text-black transition-colors">
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-3">
          {VOLETS.map((v, i) => (
            <button key={v} onClick={() => aller(i)} aria-label={v}
              className={`h-1.5 transition-all ${i === page ? "w-8 bg-gold-500" : "w-3 bg-white/20 hover:bg-white/40"}`} />
          ))}
        </div>
        <button onClick={() => aller(page + 1)} disabled={page === VOLETS.length - 1} aria-label="Volet suivant"
          className="w-11 h-11 flex items-center justify-center border border-gold-500/40 text-gold-400 disabled:opacity-20 hover:bg-gold-500 hover:text-black transition-colors">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="text-center mt-8">
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-testid="carte-reservation-rapide"
          className="inline-block text-[11px] tracking-[0.3em] uppercase text-gold-400 border-b border-gold-500/60 pb-1 hover:text-white hover:border-white transition-colors">
          Réservation rapide en ligne
        </a>
      </div>
    </div>
  );
};

export default CarteKlub;
