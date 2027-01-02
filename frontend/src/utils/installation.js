// Installation du site sur l'écran d'accueil : reconnaître le téléphone et retenir le choix du client.
const CLE = "klean_installation";
const TRENTE_JOURS = 30 * 24 * 60 * 60 * 1000;
const ua = () => navigator.userAgent || "";

export const estIphone = () => /iPhone|iPod/.test(ua());
export const estIpad = () => /iPad/.test(ua()) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
export const estAndroid = () => /Android/.test(ua());
export const estTelephone = () => estIphone() || (estAndroid() && /Mobile/.test(ua()));
export const estMobile = () => estTelephone() || estIpad() || estAndroid();

// Navigateurs intégrés aux applications, où l'installation ne marche pas.
export const applicationHote = () => {
  if (/Instagram/.test(ua())) return "Instagram";
  if (/musical_ly|BytedanceWebview|TikTok|trill/i.test(ua())) return "TikTok";
  if (/FBAN|FBAV|FB_IAB/.test(ua())) return "Facebook";
  if (/Snapchat/.test(ua())) return "Snapchat";
  return null;
};

// Depuis Safari 26, Partager est rangé dans le menu de la page (trois points).
export const safariAvecMenu = () => {
  const version = ua().match(/Version\/(\d+)/);
  return Boolean(version) && Number(version[1]) >= 26;
};
export const autreNavigateurIphone = () => /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(ua());

export const estInstallee = () =>
  window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

// Chrome sur Android peut dire si l'application est déjà installée ; Safari ne le permet pas.
export const dejaInstalleeAndroid = async () => {
  try {
    return (await navigator.getInstalledRelatedApps?.())?.length > 0;
  } catch {
    return false;
  }
};

const lire = () => {
  try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; }
};
const ecrire = (valeur) => {
  try { localStorage.setItem(CLE, JSON.stringify(valeur)); } catch { /* navigation privée */ }
};
export const noterPlusTard = () => ecrire({ plusTard: Date.now() });
export const noterInstallee = () => ecrire({ installee: true });
export const peutProposer = () => {
  const { plusTard, installee } = lire();
  return !installee && !(plusTard && Date.now() - plusTard < TRENTE_JOURS);
};

export const OUVRIR = "klean:installer";
export const demanderInstallation = () => window.dispatchEvent(new Event(OUVRIR));
