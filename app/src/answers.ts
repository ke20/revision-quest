// La réponse attendue d'un exercice raté, au format de la réponse donnée que le jeu envoie (js/exercises/types/*.js),
// et le diff entre les deux.

/** Ce que le pack dit de la bonne réponse, selon le type de l'exercice. */
export type Expected =
  /** mcq et order : une réponse (ou des variantes) ; fill et question : plusieurs acceptées, la plus proche est montrée. */
  | { kind: "text"; texts: string[] }
  /** match « gauche → droite » et sort « élément → catégorie » : la réponse donnée n'en cite qu'une partie. */
  | { kind: "pairs"; pairs: [string, string][] }
  /** spot : l'enfant touche un mot ; la réponse attendue est le mot faux et sa correction, sans diff. */
  | { kind: "spot"; text: string };

/** fraction(a/b) des packs (js/core/pack-rules.js), écrite « a/b » en texte. */
export const FRACTION_RE = /fraction\([^\S\n]*([^\s/()]+(?:[^\S\n]+[^\s/()]+)*)[^\S\n]*\/[^\S\n]*([^\s/()]+(?:[^\S\n]+[^\s/()]+)*)[^\S\n]*\)/g;

/** Le texte comme le jeu le compare (plain() de js/exercises/common/text.js) : fraction(a/b) → a/b,
    [[mot|traduction]] → mot, sans **. */
export function gamePlain(s: unknown): string {
  return String(s ?? "").replace(FRACTION_RE, "$1/$2").replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");
}

/** Un texte à plusieurs trous (une fraction à compléter compte pour un) : la phrase complétée avec la première réponse
    de chaque ___, dans l'ordre, fractions écrites a/b, au format du given du jeu (js/exercises/common/checks.js
    fillValue). Null avec un seul trou : answers y liste les réponses entières. */
export function fillSolution(sentence: unknown, answers: unknown): string | null {
  const s = String(sentence ?? "");
  let units = 0;
  const rest = s.replace(FRACTION_RE, (m: string, a: string, b: string) => {
    if (a !== "___" && b !== "___") return m;
    units++;
    return " ";
  });
  units += rest.split("___").length - 1;
  if (units < 2 || !Array.isArray(answers)) return null;
  const first = answers.map((a: unknown) => String((Array.isArray(a) ? a[0] : a) ?? ""));
  let k = 0;
  return gamePlain(s.replace(/___/g, () => first[k++] ?? ""));
}

const strings = (x: unknown): string[] => (Array.isArray(x) ? x.filter((s): s is string => typeof s === "string") : []);
/** Des mots remis dans l'ordre, comme le jeu les joint (pas d'espace avant la ponctuation). */
const sentence = (words: string[]): string => words.map(gamePlain).join(" ").replace(/\s+([?.!,])/g, "$1");

/** La bonne réponse d'un exercice brut du pack ; null pour un type inconnu ou un exercice incomplet. */
export function expectedOf(raw: Record<string, unknown>): Expected | null {
  switch (raw.type) {
    case "mcq": {
      const options = strings(raw.options).map(gamePlain);
      const answer = raw.answer;
      if (typeof answer === "number" && options[answer] !== undefined) return { kind: "text", texts: [options[answer]] };
      if (Array.isArray(answer)) return { kind: "text", texts: [answer.map((i) => options[Number(i)] ?? "").join(" · ")] };
      return null;
    }
    case "fill":
    case "question": {
      const several = raw.type === "fill" ? fillSolution(raw.sentence, raw.answers) : null;
      if (several !== null) return { kind: "text", texts: [several] };
      const texts = strings(raw.answers).map(gamePlain);
      return texts.length ? { kind: "text", texts } : null;
    }
    case "order": {
      const words = strings(raw.words);
      if (!words.length) return null;
      const alternatives = Array.isArray(raw.alternatives) ? raw.alternatives.map(strings) : [];
      return { kind: "text", texts: [words, ...alternatives].map(sentence) };
    }
    case "spot": {
      const tokens = strings(raw.tokens);
      const wrong = typeof raw.wrongIndex === "number" ? tokens[raw.wrongIndex] : undefined;
      return wrong === undefined ? null : { kind: "spot", text: gamePlain(wrong) + " → " + gamePlain(raw.correction) };
    }
    case "match": {
      const pairs = Array.isArray(raw.pairs) ? raw.pairs : [];
      return { kind: "pairs", pairs: pairs.map((p: Record<string, unknown>): [string, string] => [gamePlain(p?.left), gamePlain(p?.right)]) };
    }
    case "sort": {
      const categories = Array.isArray(raw.categories) ? raw.categories : [];
      const label = (id: unknown) => gamePlain(categories.find((c: Record<string, unknown>) => c?.id === id)?.label);
      const items = Array.isArray(raw.items) ? raw.items : [];
      return { kind: "pairs", pairs: items.map((i: Record<string, unknown>): [string, string] => [gamePlain(i?.text), label(i?.cat)]) };
    }
  }
  return null;
}

/** La distance d'édition entre deux textes (casse ignorée), pour choisir la réponse acceptée la plus proche. */
export function distance(a: string, b: string): number {
  const x = Array.from(a.toLowerCase()), y = Array.from(b.toLowerCase());
  let row = Array.from({ length: y.length + 1 }, (_, j) => j);
  for (let i = 1; i <= x.length; i++) {
    const next = [i];
    for (let j = 1; j <= y.length; j++) next[j] = Math.min((row[j] ?? 0) + 1, (next[j - 1] ?? 0) + 1, (row[j - 1] ?? 0) + (x[i - 1] === y[j - 1] ? 0 : 1));
    row = next;
  }
  return row[y.length] ?? 0;
}

/** La réponse attendue, à comparer à celle donnée ; null si le pack ne permet pas de la retrouver. */
export function expectedAnswer(e: Expected, given: string): string | null {
  if (e.kind === "spot") return e.text;
  if (e.kind === "text") {
    return e.texts.reduce<string | null>((best, t) => (best === null || distance(t, given) < distance(best, given) ? t : best), null);
  }
  // « gauche → droite · gauche → droite » : chaque gauche citée, avec sa bonne droite
  const parts = given.split(" · ").map((part) => {
    const left = part.split(" → ")[0];
    const pair = e.pairs.find(([l]) => l === left);
    return pair ? pair[0] + " → " + pair[1] : null;
  });
  return parts.every((p) => p !== null) ? parts.join(" · ") : null;
}

export interface DiffPart {
  text: string;
  /** Absent de l'autre réponse. */
  changed: boolean;
}

/** Les morceaux de a absents de b et ceux de b absents de a (plus longue sous-suite commune), mot à mot, ou lettre à
    lettre quand les deux réponses tiennent en un mot (« 24 » / « −24 »). Deux mots qui n'ont pas la moitié de leurs
    lettres en commun (« antarctique » / « africaine ») sont surlignés en entier. */
export function diff(a: string, b: string): { a: DiffPart[]; b: DiffPart[] } {
  const oneWord = !/\s/.test(a.trim()) && !/\s/.test(b.trim());
  const split = (s: string) => (oneWord ? Array.from(s) : s.split(/(\s+)/).filter(Boolean));
  const x = split(a), y = split(b);
  // lcs[i][j] : longueur de la plus longue sous-suite commune de x[i..] et y[j..]
  const lcs = Array.from({ length: x.length + 1 }, () => new Array<number>(y.length + 1).fill(0));
  for (let i = x.length - 1; i >= 0; i--) {
    for (let j = y.length - 1; j >= 0; j--) {
      lcs[i]![j] = x[i] === y[j] ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!);
    }
  }
  if (oneWord && 2 * lcs[0]![0]! < Math.max(x.length, y.length)) {
    return { a: a ? [{ text: a, changed: true }] : [], b: b ? [{ text: b, changed: true }] : [] };
  }
  const outA: DiffPart[] = [], outB: DiffPart[] = [];
  const push = (out: DiffPart[], text: string, changed: boolean) => {
    const last = out[out.length - 1];
    if (last?.changed === changed) last.text += text;
    else out.push({ text, changed });
  };
  let i = 0, j = 0;
  while (i < x.length || j < y.length) {
    if (i < x.length && j < y.length && x[i] === y[j]) { push(outA, x[i]!, false); push(outB, y[j]!, false); i++; j++; }
    else if (j >= y.length || (i < x.length && lcs[i + 1]![j]! >= lcs[i]![j + 1]!)) push(outA, x[i++]!, true);
    else push(outB, y[j++]!, true);
  }
  return { a: outA, b: outB };
}
