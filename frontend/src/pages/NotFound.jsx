import { Link } from "react-router-dom";
import SEOHead from "../components/SEOHead";
import BookButton from "../components/BookButton";

const NotFound = () => (
  <div data-testid="not-found-page" className="pt-24 bg-obsidian">
    <SEOHead page="notFound" />
    <section className="section-spacing">
      <div className="section-container text-center max-w-2xl">
        <span className="premium-label mb-6 block">Erreur 404</span>
        <h1 className="font-cinzel font-bold text-4xl sm:text-5xl text-white uppercase tracking-wide mb-6">
          Page introuvable
        </h1>
        <div className="gold-divider mx-auto mb-8" />
        <p className="text-neutral-400 text-lg mb-10">
          Cette page n'existe pas ou a été déplacée.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <BookButton source="404">Réserver un rendez-vous</BookButton>
          <Link to="/" className="btn-secondary inline-flex items-center justify-center">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default NotFound;
