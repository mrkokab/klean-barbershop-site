import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Calendar } from "lucide-react";

import { BOOKING_URL } from "../config/booking";
import { trackBookingClick } from "../utils/analytics";

const FloatingBookButton = () => {
  const { pathname } = useLocation();
  const [cache, setCache] = useState(pathname === "/");

  // Sur l'accueil, la barre n'apparaît qu'une fois le bouton du haut sorti de l'écran :
  // un seul bouton « rendez-vous » visible à la fois.
  useEffect(() => {
    const bouton = document.querySelector('[data-testid="book-btn-hero"]');
    if (!bouton) {
      setCache(false);
      return undefined;
    }
    const vue = new IntersectionObserver(([entree]) => setCache(entree.isIntersecting));
    vue.observe(bouton);
    return () => vue.disconnect();
  }, [pathname]);

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackBookingClick("barre-mobile")}
      data-testid="floating-book-btn"
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden
                 bg-gold-500 text-black
                 flex items-center justify-center gap-3
                 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] px-6
                 font-semibold text-sm uppercase tracking-wider
                 active:bg-gold-400 transition-transform duration-300 motion-reduce:transition-none
                 shadow-[0_-4px_20px_rgba(0,0,0,0.3)] ${cache ? "translate-y-[130%] invisible" : ""}`}
    >
      <Calendar size={20} strokeWidth={2} aria-hidden="true" />
      <span>Réserver un rendez-vous</span>
    </a>
  );
};

export default FloatingBookButton;
