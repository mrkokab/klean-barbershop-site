import { useState } from "react";
import { homeService } from "../config/tarifs";

// Rien n'est enregistré : le message est préparé ici, puis envoyé par le client dans WhatsApp.
const ServiceDomicile = () => {
  const [f, setF] = useState({ lieu: "À domicile", ville: "", date: "", prestation: "" });
  const maj = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const jour = f.date ? f.date.split("-").reverse().join("/") : "à définir";
  const texte = `Bonjour KLEAN, je souhaite un déplacement.\nLieu : ${f.lieu}\nVille : ${f.ville || "à préciser"}\nDate : ${jour}\nPrestation : ${f.prestation || "à préciser"}`;
  const champ = "w-full bg-black/30 border border-beige-200/20 px-4 py-3 text-white placeholder:text-beige-200/40 focus:outline-none focus:border-gold-400 [color-scheme:dark]";
  const label = "block text-sm text-beige-200/80 mb-2";

  return (
    <section data-testid="service-domicile" className="border-y border-gold-500/20" style={{ background: "linear-gradient(180deg, #3A3127 0%, #2B241C 100%)" }}>
      <div className="section-container py-20 lg:py-28 grid lg:grid-cols-2 gap-14 lg:gap-24">
        <div>
          <h2 className="font-decorative font-bold text-3xl md:text-4xl text-beige-100 uppercase tracking-wide mb-6">Home Service</h2>
          <p className="text-beige-200/80 leading-relaxed max-w-md mb-8">Votre barbier se déplace chez vous, au bureau ou sur votre événement. {homeService.base}, plus le déplacement :</p>
          <ul className="max-w-md">
            {homeService.deplacements.map((d) => (
              <li key={d.quand} className="flex justify-between gap-6 py-4 border-b border-beige-200/10 text-beige-100"><span>{d.quand}</span><span className="font-cinzel text-xl text-gold-400 whitespace-nowrap">+ {d.montant}</span></li>
            ))}
          </ul>
        </div>
        <div className="grid sm:grid-cols-2 gap-5 content-start">
          <div><label className={label} htmlFor="hs-lieu">Lieu</label>
            <select id="hs-lieu" className={champ} value={f.lieu} onChange={maj("lieu")}><option>À domicile</option><option>Au bureau</option><option>Événement</option></select></div>
          <div><label className={label} htmlFor="hs-ville">Ville</label><input id="hs-ville" className={champ} value={f.ville} onChange={maj("ville")} autoComplete="address-level2" /></div>
          <div><label className={label} htmlFor="hs-date">Date souhaitée</label><input id="hs-date" type="date" className={champ} value={f.date} onChange={maj("date")} /></div>
          <div><label className={label} htmlFor="hs-presta">Prestation</label><input id="hs-presta" className={champ} value={f.prestation} onChange={maj("prestation")} placeholder="Coupe + barbe" /></div>
          <div className="sm:col-span-2">
            <a href={`https://wa.me/33699393917?text=${encodeURIComponent(texte)}`} target="_blank" rel="noopener noreferrer" data-testid="domicile-whatsapp" className="btn-book inline-flex items-center justify-center w-full sm:w-auto">Continuer sur WhatsApp</a>
            <p className="text-beige-200/60 text-xs mt-4">Le site n'enregistre rien. Le salon confirme le prix et la disponibilité par message.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDomicile;
