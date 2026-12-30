// Dates clés, heure de Paris. L'affichage du site change tout seul à ces moments.
export const klubOuvert = () => new Date() >= new Date("2027-01-03T00:00:00+01:00");
export const soireeAVenir = () => new Date() < new Date("2026-12-30T22:00:00+01:00");
