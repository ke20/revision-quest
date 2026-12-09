// Niveaux et avatars du contrat (common.yaml) : un Record sur l'énumération oblige à suivre le contrat.
import type { Avatar, Level } from "./api/client";

export const LEVEL_LABELS: Record<Level, string> = {
  cp: "CP", ce1: "CE1", ce2: "CE2", cm1: "CM1", cm2: "CM2",
  "6e": "6e", "5e": "5e", "4e": "4e", "3e": "3e",
  "2nde": "2nde", "1re": "1re", terminale: "Terminale",
};
export const LEVELS = Object.keys(LEVEL_LABELS) as Level[];

const AVATAR_SET: Record<Avatar, true> = {
  "🦊": true, "🐼": true, "🐯": true, "🦄": true, "🐸": true, "🐙": true, "🦖": true,
  "🐨": true, "🐱": true, "🐶": true, "🚀": true, "⚽": true, "🙂": true,
};
export const AVATARS = Object.keys(AVATAR_SET) as Avatar[];
