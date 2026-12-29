import { Crown } from "lucide-react";
import { klubOuvert } from "../config/dates";

const BadgeMembres = () => (
  <span className="inline-flex items-center gap-1 text-xs text-gold-400 whitespace-nowrap">
    <Crown size={12} aria-hidden="true" /> {klubOuvert() ? "Membres" : "Membres dès le 3 janv."}
  </span>
);

export default BadgeMembres;
