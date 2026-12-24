// Les règles des packs du jeu (js/core/pack-rules.js), chargées comme un script du site : l'espace adulte vérifie un
// chapitre avec les mêmes règles que le jeu et l'éditeur. Un chapitre au format strict (.js) n'est jamais exécuté :
// parseStrict le lit comme du texte (JSON.parse).
import { script } from "./catalog";

/** Un message d'erreur (bloquant) ou de conseil. */
export type PackReport = (message: string) => void;

/** La partie de PackRules dont l'espace adulte se sert. */
export interface PackRulesLib {
  /** Le format courant des packs (clé `format`). */
  FORMAT: number;
  /** Un chemin de chapitre `<niveau>/<matiere>/<cours>`, avec ses trois parties en groupes. */
  PATH_RE: RegExp;
  /** L'id d'un exercice : un UUID v4 en minuscules. */
  UUID_RE: RegExp;
  /** Le texte d'un fichier au format strict → l'objet du pack ; lève une Error au message en français. */
  parseStrict(text: string): unknown;
  checkFormat(format: unknown, err: PackReport): void;
  checkLang(lang: unknown, err: PackReport): void;
  validateMeta(meta: unknown, err: PackReport): boolean;
  validateContent(pack: unknown, err: PackReport, warn: PackReport, opts?: { requireIds?: boolean }): unknown;
}

declare global {
  interface Window {
    PackRules?: PackRulesLib;
  }
}

let loading: Promise<PackRulesLib | null> | null = null;
/** Les règles, chargées une fois ; null si le fichier manque. */
export function loadPackRules(): Promise<PackRulesLib | null> {
  loading ??= script("/js/core/pack-rules.js").then(() => window.PackRules ?? null, () => null);
  return loading;
}
