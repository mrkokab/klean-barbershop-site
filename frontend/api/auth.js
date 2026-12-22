// Connexion au back-office (Decap CMS) via GitHub — étape 1 : redirection vers GitHub.
// Flux OAuth standard de GitHub ; le secret reste côté serveur (variables d'environnement Vercel).
const crypto = require("crypto");

module.exports = (req, res) => {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  if (!clientId) {
    res.status(500).send("Back-office non configuré (identifiant GitHub manquant).");
    return;
  }
  const state = crypto.randomBytes(24).toString("hex");
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const redirectUri = `https://${host}/api/callback`;
  res.setHeader("Set-Cookie", `decap_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("scope", "public_repo");
  url.searchParams.set("state", state);
  res.writeHead(302, { Location: url.toString() });
  res.end();
};
