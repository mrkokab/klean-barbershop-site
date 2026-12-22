// Connexion au back-office (Decap CMS) via GitHub — étape 2 : retour de GitHub.
// Vérifie le paramètre « state » (anti-falsification), échange le code contre un jeton,
// puis le transmet uniquement à la fenêtre du back-office de ce même site.
const ORIGINES = ["https://www.kleanbarbershop.fr", "https://kleanbarbershop.fr"];

const lireCookie = (req, nom) => {
  const brut = req.headers.cookie || "";
  const m = brut.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${nom}=`));
  return m ? m.slice(nom.length + 1) : null;
};

const page = (statut, contenu) => `<!doctype html><html><body><script>
(function () {
  var origines = ${JSON.stringify(ORIGINES)};
  function recevoir(e) {
    if (origines.indexOf(e.origin) === -1) return;
    window.opener.postMessage("authorization:github:${statut}:" + ${JSON.stringify(JSON.stringify(contenu))}, e.origin);
    window.removeEventListener("message", recevoir, false);
  }
  window.addEventListener("message", recevoir, false);
  window.opener && window.opener.postMessage("authorizing:github", "*");
})();
</script></body></html>`;

module.exports = async (req, res) => {
  res.setHeader("Set-Cookie", "decap_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  const { code, state } = req.query || {};
  const attendu = lireCookie(req, "decap_oauth_state");
  if (!code || !state || !attendu || state !== attendu) {
    res.status(400).send(page("error", { message: "Connexion refusée (vérification de sécurité échouée). Réessayez." }));
    return;
  }
  try {
    const r = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.OAUTH_GITHUB_CLIENT_ID,
        client_secret: process.env.OAUTH_GITHUB_CLIENT_SECRET,
        code,
      }),
    });
    const data = await r.json();
    if (!data.access_token) {
      res.status(401).send(page("error", { message: "GitHub n'a pas accepté la connexion." }));
      return;
    }
    res.status(200).send(page("success", { token: data.access_token, provider: "github" }));
  } catch (e) {
    res.status(500).send(page("error", { message: "Erreur de connexion à GitHub." }));
  }
};
