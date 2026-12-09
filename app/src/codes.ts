// Le code de l'enfant (PinKind du contrat), les codes à taper (carte, code parent) et le lien du QR code de la carte.
import type { Schemas } from "./api/client";

export type PinKind = Schemas["PinKind"];
// Les images d'un code emoji2 / emoji3 (oas : PinEmoji, pas exposé en type), dans l'ordre de la grille du jeu (5 × 5).
// tests/unit/codes.test.ts vérifie qu'elles suivent le contrat.
export const PIN_EMOJI: readonly string[] = [
  "🐶", "🐱", "🐰", "🐻", "🐼", "🐸", "🦁", "🐷", "🐵", "🐮", "🐔", "🐟", "🦋", "🍎", "🍌", "🍓", "🍉", "⚽", "🚗", "🚲",
  "🏠", "🌟", "🌈", "🎈", "🚀",
];

/** Ce que l'enfant tape, selon le type de son code. */
export const PIN_HELP: Record<PinKind, string> = {
  emoji2: "2 images, à la suite.",
  emoji3: "3 images, à la suite.",
  digits: "4 à 6 chiffres.",
  mixed: "4 à 20 lettres et chiffres, avec au moins une lettre et un chiffre.",
};

/** Le nombre d'images d'un code en images, 0 sinon. */
export function pictures(kind: PinKind): number {
  return kind === "emoji2" ? 2 : kind === "emoji3" ? 3 : 0;
}

/** Le code a la forme attendue (le serveur refuse en plus un symbole répété ou une suite : 1111, 1234). */
export function pinComplete(kind: PinKind, pin: string): boolean {
  const size = pictures(kind);
  if (size) return [...pin].length === size && [...pin].every((c) => PIN_EMOJI.includes(c));
  if (kind === "digits") return /^[0-9]{4,6}$/.test(pin);
  return /^[A-Za-z0-9]{4,20}$/.test(pin) && /[A-Za-z]/.test(pin) && /[0-9]/.test(pin);
}

/** Un code de 8 caractères en deux groupes de 4, plus facile à recopier : B4WT-9KHE. */
export function groups(code: string): string {
  return code.length === 8 ? code.slice(0, 4) + "-" + code.slice(4) : code;
}

/** Le lien du QR code de la carte : le jeu, avec le secret après « # » (jamais envoyé au serveur dans l'adresse). */
export function cardLink(origin: string, secret: string): string {
  return origin + "/#carte=" + secret;
}
