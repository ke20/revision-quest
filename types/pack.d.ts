// Format of a content pack (packs/<niveau>/<matiere>/<cours>.js), as described in packs/README.md.
// Used in JSDoc comments of js/*.js (checked by `npm run typecheck`); never loaded by the browser.

/** **bold** and [[word|translation]] are allowed in a rich text. */
type RichText = string;

interface PackMeta {
  title: string;
  description: string;
  icon: string;
  color?: string;
  license?: string;
  author?: string;
  basedOn?: string;
}

interface PackDocument {
  id: string;
  title?: string;
  from?: string;
  text: RichText;
  screen?: boolean;
}

/** [x, y] in grid units, or [longitude, latitude] in degrees on a map; then an optional name position or "hidden". */
type FigurePoint = [number, number] | [number, number, string];
interface Figure {
  w: number;
  /** Required, except on a map (computed from w and the view). */
  h?: number;
  /** "world": the land of the world drawn under the figure; points are then [longitude, latitude]. */
  map?: string;
  /** On a map: the part of the world shown, [lonMin, latMin, lonMax, latMax] in degrees (default: the whole world). */
  view?: number[];
  grid?: boolean;
  points?: Record<string, FigurePoint>;
  /** segment / line / ray / circle (centre, point du cercle) / rightAngle / angle / ticks / axis / arrow (A → B) / note
      (a word at one point, in label) / area (3 to 20 points, filled with `fill`); dashed on segment, line, ray, circle
      and arrow. */
  draw?: Array<Record<string, unknown>>;
  alt?: string;
  caption?: string;
  /** Under the drawing: { fill | line | arrow | symbol, label }; line and arrow: "plain" | "hl" | "dashed". */
  legend?: Array<{ fill?: string; line?: string; arrow?: string; symbol?: string; label: string }>;
}

type TableCell = string | { text: string; span?: number; hl?: boolean };
interface Table {
  rows: TableCell[][];
  head?: number;
  groups?: number;
  caption?: string;
  alt?: string;
}

interface Lesson {
  title?: RichText;
  points?: RichText[];
  examples?: RichText[];
  figures?: Figure[];
  tables?: Table[];
}

/** Fields shared by every exercise type. */
interface ExerciseBase {
  /** UUID v4 given once and never changed: players' detailed mistakes point to it. Required in the repo packs. */
  id?: string;
  prompt: RichText;
  explanation?: RichText;
  hint?: RichText;
  docId?: string;
  /** Old name of docId (letters of the first English pack). */
  letterId?: string;
  figure?: Figure;
  table?: Table;
}
interface McqExercise extends ExerciseBase {
  type: "mcq";
  options: string[];
  answer: number | number[];
  showCount?: boolean;
}
interface SortExercise extends ExerciseBase {
  type: "sort";
  categories: Array<{ id: string; label: string }>;
  items: Array<{ text: string; cat: string }>;
}
interface MatchExercise extends ExerciseBase {
  type: "match";
  pairs: Array<{ left: string; right: string }>;
}
interface OrderExercise extends ExerciseBase {
  type: "order";
  words: string[];
  distractors?: string[];
  alternatives?: string[][];
  translation?: RichText;
}
interface FillExercise extends ExerciseBase {
  type: "fill";
  sentence: string;
  answers: string[];
  /** Text read aloud by the device voice (listening exercise). */
  listen?: string;
}
interface SpotExercise extends ExerciseBase {
  type: "spot";
  tokens: string[];
  wrongIndex: number;
  correction: string;
}
interface QuestionExercise extends ExerciseBase {
  type: "question";
  /** Accepted answers (plain text): case, spaces, punctuation, English short forms and a capital's accent ignored. */
  answers: string[];
  /** A box of several lines (long answer, two sentences to translate). */
  multiline?: boolean;
}
type Exercise = McqExercise | SortExercise | MatchExercise | OrderExercise | FillExercise | SpotExercise | QuestionExercise;

interface World {
  id: number | string;
  title: string;
  subtitle?: string;
  subtitleFr?: string;
  icon?: string;
  color?: string;
  lesson?: Lesson;
  /** The boss only: questions drawn from its exercises at each run (10 to 20); all of them when missing. */
  draw?: number;
  /** Calculator: true = allowed, false = not allowed (shown on the lesson card and while playing); missing = nothing said. */
  calculator?: boolean;
  exercises: Exercise[];
}

interface Pack {
  path: string;
  lang: "fr" | "en" | "es";
  meta?: PackMeta;
  documents?: PackDocument[];
  /** Old name of documents (first English pack). */
  letters?: PackDocument[];
  worlds: World[];
}

/** One line of packs/catalog.js written from a pack (tools/pack-add.js). */
interface CatalogEntry {
  path: string;
  title: string;
  description?: string;
  icon: string;
  color?: string;
  lang: Pack["lang"];
  worldCount: number;
  /** Id of the last world (the boss), as a string. */
  boss?: string;
}

/** Reports one problem found by a check of js/core/pack-rules.js (err: blocking, warn: advice). Messages in French. */
type PackReport = (message: string) => void;
