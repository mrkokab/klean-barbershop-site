import { useEffect, useRef, useState } from "react";
import { applicationHote, autreNavigateurIphone, estAndroid, estIpad, safariAvecMenu } from "../utils/installation";

// Dessins des boutons du téléphone, refaits pour le guide (pas des captures d'écran).
const Partager = ({ taille = 22 }) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 9H6.5A1.5 1.5 0 0 0 5 10.5v9A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 17.5 9H16M12 15V3M8.5 6.5 12 3l3.5 3.5" />
  </svg>
);
const CarrePlus = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8.5v7M8.5 12h7" />
  </svg>
);
const Points = ({ vertical }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {[5, 12, 19].map((p) => <circle key={p} cx={vertical ? 12 : p} cy={vertical ? p : 12} r="2" />)}
  </svg>
);

const Cible = ({ children, rond = true }) => (
  <span className={`inline-flex items-center justify-center bg-white text-[#0a62d0] ring-[3px] ring-gold-500 ${rond ? "w-11 h-11 rounded-full" : "px-4 h-10 rounded-full font-semibold text-sm"}`}>{children}</span>
);
const Ecran = ({ children }) => (
  <div aria-hidden="true" className="mt-3 rounded-xl bg-[#e9e9ee] text-[#1c1c1e] p-3 text-sm select-none">{children}</div>
);
const Barre = ({ children }) => (
  <div className="flex items-center gap-3">
    <span className="flex-1 min-w-0 truncate h-11 rounded-full bg-white flex items-center justify-center">kleanbarbershop.fr</span>
    {children}
  </div>
);
const Ligne = ({ icone, children, cible }) => (
  <div className={`flex items-center justify-between h-11 px-4 bg-white rounded-lg ${cible ? "ring-[3px] ring-gold-500 font-semibold" : "text-neutral-500"}`}>
    <span>{children}</span>{icone}
  </div>
);
const Fiche = ({ bouton, appWeb }) => (
  <>
    <div className="flex justify-end"><Cible rond={false}>{bouton}</Cible></div>
    <div className="flex items-center gap-3 bg-white rounded-lg p-3 mt-3">
      <img src="/apple-touch-icon.png" alt="" width="40" height="40" className="w-10 h-10 rounded-[10px]" /><span>KLEAN</span>
    </div>
    {appWeb && (
      <div className="flex items-center justify-between bg-white rounded-lg h-11 px-4 mt-2">
        <span>Ouvrir comme app web</span>
        <span className="w-11 h-6 rounded-full bg-[#34c759] flex justify-end p-0.5"><span className="w-5 h-5 rounded-full bg-white" /></span>
      </div>
    )}
  </>
);

const etapesIphone = () => {
  const menu = !autreNavigateurIphone() && !estIpad() && safariAvecMenu();
  return [
    menu
      ? {
          titre: "Touchez Partager",
          texte: "Il est dans le menu de la page : touchez d'abord les 3 points, à côté de l'adresse. Si vous voyez déjà le carré avec une flèche, touchez-le directement.",
          image: <><Barre><Cible><Points /></Cible></Barre><div className="mt-3"><Ligne cible icone={<Partager />}>Partager</Ligne></div></>,
        }
      : {
          titre: "Touchez Partager",
          texte: "C'est le carré avec une flèche vers le haut, dans la barre du navigateur.",
          image: <Barre><Cible><Partager /></Cible></Barre>,
        },
    {
      titre: "Choisissez « Sur l'écran d'accueil »",
      texte: "Faites défiler la liste, ou touchez « En voir plus ». Toujours absent ? Tout en bas, touchez « Modifier les actions » et ajoutez-le.",
      image: <div className="space-y-2"><Ligne>Ajouter un signet</Ligne><Ligne cible icone={<CarrePlus />}>Sur l'écran d'accueil</Ligne></div>,
    },
    {
      titre: "Touchez « Ajouter »",
      texte: "Si « Ouvrir comme app web » s'affiche, laissez-le activé.",
      image: <Fiche bouton="Ajouter" appWeb />,
    },
  ];
};

const etapesAndroid = () => [
  {
    titre: "Ouvrez le menu (3 points)",
    texte: "Il est en général en haut à droite. Sur le navigateur Samsung, c'est le menu à 3 traits, en bas.",
    image: <Barre><Cible><Points vertical /></Cible></Barre>,
  },
  {
    titre: "Choisissez « Installer l'application » ou « Ajouter à l'écran d'accueil »",
    texte: "Le nom change selon le navigateur et sa version.",
    image: <div className="space-y-2"><Ligne cible>Installer l'application</Ligne><Ligne cible>Ajouter à l'écran d'accueil</Ligne></div>,
  },
  { titre: "Confirmez", texte: "Touchez « Installer » ou « Ajouter ».", image: <Fiche bouton="Installer" /> },
];

const etapesHote = (navigateur) => [
  {
    titre: "Touchez les 3 points",
    texte: "Ils sont en haut ou en bas de l'écran, selon la version de l'application.",
    image: <Barre><Cible><Points /></Cible></Barre>,
  },
  {
    titre: "Choisissez « Ouvrir dans le navigateur »",
    texte: `Le nom peut changer un peu : « navigateur externe », « Ouvrir dans ${navigateur} »…`,
    image: <Ligne cible>Ouvrir dans le navigateur</Ligne>,
  },
  {
    titre: `Dans ${navigateur}, touchez « Installer »`,
    texte: "Le lien « Installer l'application » est aussi tout en bas du site.",
    image: null,
  },
];

const GuideInstallation = ({ fermer, IconeFermer }) => {
  const ref = useRef(null);
  const [copie, setCopie] = useState(false);
  const hote = applicationHote();
  const android = estAndroid();
  const navigateur = android ? "Chrome" : "Safari";
  let etapes = etapesIphone();
  if (hote) etapes = etapesHote(navigateur);
  else if (android) etapes = etapesAndroid();

  useEffect(() => {
    const fenetre = ref.current;
    if (fenetre.showModal) fenetre.showModal(); else fenetre.setAttribute("open", "");
    const fond = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = fond; };
  }, []);

  const copier = async () => {
    try {
      await navigator.clipboard.writeText("https://www.kleanbarbershop.fr");
      setCopie(true);
    } catch { setCopie(false); }
  };

  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); fermer(false); }}
      aria-labelledby="titre-guide"
      data-testid="guide-installation"
      className="fixed inset-x-0 bottom-0 top-auto m-0 w-full max-w-lg sm:mx-auto max-h-[88vh] overflow-y-auto bg-charcoal text-white border-t border-gold-500/60 p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] backdrop:bg-black/70"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="titre-guide" className="font-cinzel font-semibold text-xl leading-snug">
          {hote ? `Ouvrez d'abord le site dans ${navigateur}` : "Installer KLEAN en 3 étapes"}
        </h2>
        <button type="button" onClick={() => fermer(false)} aria-label="Fermer le guide" className="w-11 h-11 -mt-2 -mr-2 flex items-center justify-center shrink-0"><IconeFermer size={22} /></button>
      </div>
      {hote && <p className="text-neutral-300 text-sm mt-2">Vous êtes dans le navigateur intégré à {hote}, qui ne permet pas d'installer KLEAN.</p>}
      <ol className="mt-5 space-y-6">
        {etapes.map((e, i) => (
          <li key={e.titre}>
            <p className="font-semibold"><span className="text-gold-400 mr-2">{i + 1}.</span>{e.titre}</p>
            <p className="text-neutral-300 text-sm mt-1">{e.texte}</p>
            {e.image && <Ecran>{e.image}</Ecran>}
          </li>
        ))}
      </ol>
      {hote ? (
        <>
          <button type="button" onClick={copier} className="mt-7 w-full min-h-[48px] border border-gold-500 text-gold-400 font-semibold text-sm">
            {copie ? "Adresse copiée" : "Copier l'adresse du site"}
          </button>
          <p className="text-neutral-300 text-sm mt-2">Vous ne trouvez pas le menu ? Collez l'adresse dans {navigateur} : www.kleanbarbershop.fr</p>
        </>
      ) : (
        <button type="button" onClick={() => fermer(true)} className="mt-7 w-full min-h-[48px] bg-gold-500 text-black font-semibold text-sm">C'est fait</button>
      )}
    </dialog>
  );
};

export default GuideInstallation;
