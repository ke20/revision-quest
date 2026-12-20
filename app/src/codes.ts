// Le code de l'enfant (PinKind du contrat), les codes à taper (carte, code parent, code de classe) et le lien du QR
// code de la carte.
import type { Level, Schemas } from "./api/client";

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

/** Sur la carte imprimée : le clavier que le jeu montrera à l'enfant. */
export const PIN_CARD: Record<PinKind, string> = {
  emoji2: "🐶 Ton code\u00a0: 2 images",
  emoji3: "🐶 Ton code\u00a0: 3 images",
  digits: "🔢 Ton code\u00a0: des chiffres",
  mixed: "🔤 Ton code\u00a0: lettres et chiffres",
};

/** Le type d'un nouveau code, selon le niveau de l'enfant (PinKind::forLevel) : celui que le serveur attend. Le type
    rendu par l'API reste celui du code déjà choisi, même après un changement de niveau. */
export function pinKindForLevel(level: Level): PinKind {
  if (level === "cp") return "emoji2";
  if (level === "ce1") return "emoji3";
  return level === "ce2" || level === "cm1" || level === "cm2" ? "digits" : "mixed";
}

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

/** Les minutes qui restent avant l'échéance d'un code à usage unique (code parent, code de poste), arrondies au-dessus ;
    0 ou moins : expiré. */
export function minutesLeft(expiresAt: string, now: number): number {
  return Math.ceil((Date.parse(expiresAt) - now) / 60000);
}

/** Un code en deux groupes, plus facile à recopier : 8 caractères en 4 + 4 (B4WT-9KHE), 6 en 3 + 3 (K7P-2QX). */
export function groups(code: string): string {
  return code.length === 8 || code.length === 6 ? code.slice(0, code.length / 2) + "-" + code.slice(code.length / 2) : code;
}

/** Le code d'une classe tel que tapé (minuscules, tiret ou espaces permis) en 6 caractères du contrat (JoinCode), ou
    null s'il n'en a pas la forme. */
export function joinCode(typed: string): string | null {
  const code = typed.toUpperCase().replace(/[\s-]/g, "");
  return /^[A-HJ-NP-Z2-9]{6}$/.test(code) ? code : null;
}

/** Le lien du QR code de la carte : le jeu, avec le secret après « # » (jamais envoyé au serveur dans l'adresse). */
export function cardLink(origin: string, secret: string): string {
  return origin + "/#carte=" + secret;
}
