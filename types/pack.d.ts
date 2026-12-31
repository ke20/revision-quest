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
/** A part of a frise: the band is coloured from `from` to `to` (fill: a colour of an area), its name inside. */
interface FrisePeriod { from: number; to: number; label?: string; fill?: string }
/** A date of a frise: a numbered pin above the band (label: 1 or 2 characters, "?" for a date to find); with a date
    or a text, a line of the list under the frise. */
interface FriseEvent { at: number; label?: string; date?: string; text?: string; hl?: boolean }
/** A timeline from `from` to `to` (years, or months…): graduations every `step`, a number every `every` of them. */
interface Frise { from: number; to: number; step?: number; every?: number; periods?: FrisePeriod[]; events?: FriseEvent[] }
/** A block of a chain: its name (the word to know, "?" for a name to find), its examples in small or its parts side
    by side (2 or 3 names), an emoji. */
interface ChainBlock { label: string; detail?: string; parts?: string[]; icon?: string }
/** A link between two blocks: an arrow down and/or up; true, or the word (or number, 1-2 characters) beside it. */
interface ChainLink { down?: true | string; up?: true | string }
/** Blocks one under the other, linked by arrows (chaîne d'énergie, chaîne d'information…); links[i] joins block i and
    block i + 1 (default: one arrow down). */
interface Chain { blocks: ChainBlock[]; links?: ChainLink[] }
/** A step of an animated figure: the action that leads to it (caption) and the points it moves. */
interface FigureFrame { caption: string; points?: Record<string, number[]> }
interface Figure {
  /** Required, except on a frise or a chain. */
  w?: number;
  /** Required, except on a map (computed from w and the view), a frise or a chain. */
  h?: number;
  /** A frise (timeline) instead of points and drawings: only alt and caption go with it. */
  frise?: Frise;
  /** A chain of blocks instead of points and drawings: only alt and caption go with it. */
  chain?: Chain;
  /** A course diagram (a cross-section, a device, an algorigramme), drawn by hand with a pencil (wobbly thin lines,
      coloured-pencil hatching) when the player chose it (classic figures by default). Never on geometry to measure. */
  sketch?: boolean;
  /** An animation in a loop: each frame moves some points ({ name: [x, y] }) from the frame before, with its caption. */
  frames?: FigureFrame[];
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
  /** One blank (a ___ or one fraction to complete): the accepted answers. Several blanks: one entry per ___, in reading
      order, an accepted text or the list of accepted texts for that box. */
  answers: Array<string | string[]>;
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
  /** Format the pack is written in (PackRules.FORMAT). Missing only in a course kept or sent outside the repo: 1. */
  format?: number;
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
