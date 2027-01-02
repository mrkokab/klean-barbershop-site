import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";
import GuideInstallation from "./GuideInstallation";
import {
  OUVRIR, applicationHote, dejaInstalleeAndroid, estInstallee, estTelephone,
  noterInstallee, noterPlusTard, peutProposer,
} from "../utils/installation";

const DELAI = 6000;

const InstallerApp = () => {
  const { pathname } = useLocation();
  const [attenteFinie, setAttenteFinie] = useState(false);
  const [boutonVisible, setBoutonVisible] = useState(true);
  const [ferme, setFerme] = useState(false);
  const [guide, setGuide] = useState(false);
  const declencheur = useRef(null);

  useEffect(() => {
    if (!estTelephone() || estInstallee() || !peutProposer()) return undefined;
    let actif = true;
    const minuteur = setTimeout(async () => {
      const installee = await dejaInstalleeAndroid();
      if (actif && !installee) setAttenteFinie(true);
    }, DELAI);
    return () => { actif = false; clearTimeout(minuteur); };
  }, []);

  // Sur l'accueil, on attend que le bouton « Prendre RDV » du haut soit sorti de l'écran, pour ne pas le cacher.
  useEffect(() => {
    const bouton = document.querySelector('[data-testid="book-btn-hero"]');
    if (!bouton) { setBoutonVisible(false); return undefined; }
    const vue = new IntersectionObserver(([e]) => setBoutonVisible(e.isIntersecting));
    vue.observe(bouton);
    return () => vue.disconnect();
  }, [pathname]);

  const installer = useCallback(async () => {
    const invite = window.kleanInvite;
    if (invite && !applicationHote()) {
      window.kleanInvite = null; // le navigateur ne permet de s'en servir qu'une fois
      invite.prompt();
      const { outcome } = await invite.userChoice;
      if (outcome === "accepted") noterInstallee(); else noterPlusTard();
      setFerme(true);
      return;
    }
    declencheur.current = document.activeElement;
    setGuide(true);
  }, []);

  useEffect(() => {
    const installee = () => { noterInstallee(); setFerme(true); setGuide(false); };
    window.addEventListener(OUVRIR, installer);
    window.addEventListener("appinstalled", installee);
    return () => {
      window.removeEventListener(OUVRIR, installer);
      window.removeEventListener("appinstalled", installee);
    };
  }, [installer]);

  const plusTard = () => { noterPlusTard(); setFerme(true); };
  const fermerGuide = (fait) => {
    if (fait) noterInstallee(); else noterPlusTard();
    setGuide(false);
    setFerme(true);
    declencheur.current?.focus?.();
  };

  return (
    <>
      {attenteFinie && !boutonVisible && !ferme && !guide && (
        <aside
          data-testid="bandeau-installation"
          aria-label="Installer l'application KLEAN"
          className="md:hidden fixed left-3 right-3 z-40 bottom-[calc(60px+env(safe-area-inset-bottom))] bg-charcoal border border-gold-500/60 shadow-[0_8px_30px_rgba(0,0,0,0.6)] p-4"
        >
          <div className="flex items-start gap-3">
            <img src="/android-chrome-192x192.png" alt="" width="48" height="48" className="w-12 h-12 rounded-xl shrink-0" />
            <div className="min-w-0">
              <p className="text-white font-semibold text-[15px] leading-snug">KLEAN, toujours à portée de main</p>
              <p className="text-neutral-300 text-[13px] leading-snug mt-1">
                Ajoutez KLEAN à votre écran d'accueil : réservation, Klub et Pass en un geste. Gratuit, sans passer par l'App Store.
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-3">
            <button type="button" onClick={plusTard} className="min-h-[44px] px-4 text-sm text-neutral-300">Plus tard</button>
            <button type="button" onClick={installer} className="min-h-[44px] px-6 text-sm font-semibold bg-gold-500 text-black active:bg-gold-400">Installer</button>
          </div>
        </aside>
      )}
      {guide && <GuideInstallation fermer={fermerGuide} IconeFermer={X} />}
    </>
  );
};

export default InstallerApp;
