import { useEffect, useRef } from "react";
import BookButton from "./BookButton";
import { KLEAN_IMAGES } from "../config/images";

// La photo est en noir et blanc ; une lumière chaude suit la souris ou le doigt et rend la couleur.
// Sans mouvement, la lumière dérive lentement. Avec « animations réduites », elle reste fixe.
const HeroLumiere = () => {
  const zone = useRef(null);
  const couleur = useRef(null);

  useEffect(() => {
    const el = zone.current;
    const calque = couleur.current;
    const fixe = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = { x: 62, y: 42 };
    const but = { x: 62, y: 42 };
    let dernierGeste = -Infinity;
    let visible = true;
    let trame = 0;

    const poser = () => {
      calque.style.setProperty("--lx", `${pos.x}%`);
      calque.style.setProperty("--ly", `${pos.y}%`);
    };
    poser();
    if (fixe) return undefined;

    const viser = (e) => {
      const r = calque.getBoundingClientRect();
      but.x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
      but.y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100));
      dernierGeste = performance.now();
    };
    const boucle = (t) => {
      if (t - dernierGeste > 2500) {
        but.x = 58 + 20 * Math.sin(t / 3100);
        but.y = 42 + 16 * Math.cos(t / 4300);
      }
      pos.x += (but.x - pos.x) * 0.06;
      pos.y += (but.y - pos.y) * 0.06;
      poser();
      trame = visible ? requestAnimationFrame(boucle) : 0;
    };
    const vue = new IntersectionObserver(([entree]) => {
      visible = entree.isIntersecting;
      if (visible && !trame) trame = requestAnimationFrame(boucle);
    });
    el.addEventListener("pointermove", viser, { passive: true });
    el.addEventListener("pointerdown", viser, { passive: true });
    vue.observe(el);
    return () => {
      cancelAnimationFrame(trame);
      vue.disconnect();
      el.removeEventListener("pointermove", viser);
      el.removeEventListener("pointerdown", viser);
    };
  }, []);

  const photo = "absolute inset-0 w-full h-full object-cover object-[center_60%] lg:object-center";

  return (
    <section ref={zone} data-testid="hero-section" className="relative min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-obsidian">
      <div className="absolute inset-x-0 top-0 h-[64svh] lg:h-full lg:left-[38%]">
        <img src={KLEAN_IMAGES.contour} alt="Barbier KLEAN traçant un contour sur des twists" fetchPriority="high" className={`${photo} grayscale brightness-[0.55] lg:brightness-[0.38]`} />
        <div
          ref={couleur}
          className="absolute inset-0"
          style={{
            WebkitMaskImage: "radial-gradient(circle clamp(170px, 24vw, 380px) at var(--lx) var(--ly), #000 0%, rgba(0,0,0,.75) 45%, transparent 100%)",
            maskImage: "radial-gradient(circle clamp(170px, 24vw, 380px) at var(--lx) var(--ly), #000 0%, rgba(0,0,0,.75) 45%, transparent 100%)",
          }}
        >
          <img src={KLEAN_IMAGES.contour} alt="" className={photo} />
        </div>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-obsidian via-transparent to-transparent lg:bg-gradient-to-r lg:from-obsidian lg:via-transparent lg:to-transparent" />
      </div>

      <div className="relative z-10 section-container w-full pt-[52svh] pb-24 lg:pt-32 pointer-events-none">
        <p className="premium-label mb-6">Barbershop · Tigery (91)</p>
        <h1 className="font-cinzel font-bold text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-white uppercase tracking-[0.08em] leading-none">KLEAN</h1>
        <p className="font-cinzel text-sm sm:text-base text-gold-400 uppercase tracking-[0.22em] mt-6">
          Wear your crown.<br className="sm:hidden" /> Stay KLEAN.
        </p>
        <p className="text-neutral-300 text-base md:text-lg max-w-md mt-5 leading-relaxed">
          Coupes, barbe, tresses et locks. Avec ou sans rendez-vous.
        </p>
        <div className="mt-10 pointer-events-auto hidden md:inline-block">
          <BookButton source="hero">Réserver un rendez-vous</BookButton>
        </div>
      </div>
    </section>
  );
};

export default HeroLumiere;
