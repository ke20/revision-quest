/* ---------- js/exercises/ (private) ----------
   The exercise scripts share their functions through window.ExercisesParts while they load:
   common/*.js, then types/*.js, then exercises.js, which builds window.Exercises (ExercisesApi) and deletes it. */

/** Render options once render() has filled the defaults. */
type ExRenderOpts = RenderOptions & {
  onReady: NonNullable<RenderOptions["onReady"]>;
  onRetry: NonNullable<RenderOptions["onRetry"]>;
  data: LoadedPack | null;
};
type ExDone = (res: RenderedResult) => void;
type ExRenderer<E> = (ex: E, container: HTMLElement, done: ExDone, opts: ExRenderOpts) => ExerciseController;
/** Common frame of an exercise (js/exercises/common/dom.js). */
interface ExFrame { root: HTMLDivElement; body: HTMLDivElement; head: HTMLDivElement }
/** The fraction to complete of a fill sentence: the text around it, and each part (null: a blank to type). */
interface FractionBlank { before: string; after: string; num: string | null; den: string | null }
/** A part of a fill sentence: text, a word blank, or a fraction with blank parts (null: a part to type). */
type FillPart = { text: string } | { blank: true } | { num: string | null; den: string | null };

interface ExercisesParts {
  // common/text.js
  /** UI text in the current language (window.I18N), or the key itself. */
  T(key: string, ...args: unknown[]): string;
  escapeHtml: ExercisesApi["escapeHtml"];
  rich: ExercisesApi["rich"];
  plain: ExercisesApi["plain"];
  /** An answer for the correction bar: markup removed except fraction(a/b) (drawn by rich()). */
  answerText(text: unknown): string;
  normalize: ExercisesApi["normalize"];
  /** The fraction with a blank of a fill sentence (fraction(___/100)…), or null. */
  fractionBlank(sentence: string): FractionBlank | null;
  /** The parts of a fill sentence in reading order. */
  fillParts(sentence: string): FillPart[];
  /** Number of blanks of a fill sentence (a fraction to complete counts as one). */
  fillUnits(sentence: string): number;
  /** A fill sentence with its boxes filled in reading order, fractions kept fraction(a/b). */
  fillCompleted(sentence: string, values: string[]): string;
  answerFraction: ExercisesApi["answerFraction"];
  typedFractions: ExercisesApi["typedFractions"];
  /** "x^2" typed on a phone keyboard → "x²" (and ^3 → ³); shared with checks.js. */
  powers(s: string): string;
  // common/checks.js
  fillAccepted: ExercisesApi["fillAccepted"];
  fillValue: ExercisesApi["fillValue"];
  /** A fill with several blanks (one answer per ___). */
  multiFill(ex: FillExercise): boolean;
  fillBoxes: ExercisesApi["fillBoxes"];
  fillSolution: ExercisesApi["fillSolution"];
  orderAccepted: ExercisesApi["orderAccepted"];
  countWords: ExercisesApi["countWords"];
  answerKey: ExercisesApi["answerKey"];
  questionAccepted: ExercisesApi["questionAccepted"];
  mcqMultiAccepted: ExercisesApi["mcqMultiAccepted"];
  // common/dom.js
  shuffle<T>(arr: T[]): T[];
  shuffleDifferent<T>(arr: T[], same: (a: T[], b: T[]) => boolean): T[];
  el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string | null, html?: string | null): HTMLElementTagNameMap[K];
  frame(ex: Exercise, container: HTMLElement, opts: ExRenderOpts): ExFrame;
  lockAll(root: HTMLElement): void;
  revealBox(html: string, cls?: string): HTMLDivElement;
  /** A box to type a short answer in. */
  typingBox(cls: string, label: string): HTMLInputElement;
  /** A fraction on two lines with a box for each part to type (null). */
  fractionBoxes(num: string | null, den: string | null): { root: HTMLSpanElement; inputs: HTMLInputElement[] };
  /** Boxes answered together (ready when all filled, Enter to the next empty box, then answer). */
  chainBoxes(inputs: HTMLInputElement[], onReady: (ready: boolean) => void, answer: () => void, minWidth: number): { filled: () => boolean };
  // common/bubbles.js
  closeBubble: ExercisesApi["closeBubble"];
  initTranslations: ExercisesApi["initTranslations"];
  // common/speech.js
  voiceKey: ExercisesApi["voiceKey"];
  voiceQuality: ExercisesApi["voiceQuality"];
  pickVoice: ExercisesApi["pickVoice"];
  Speech: SpeechApi;
  listenBar(ex: FillExercise, head: HTMLElement, onSkip: () => void): void;
  // common/documents.js
  findDocument: ExercisesApi["findDocument"];
  docCard(doc: PackDocument, cls: string): HTMLDivElement;
  openText(doc: PackDocument): void;
  closeText: ExercisesApi["closeText"];
  readingScreen(doc: PackDocument, container: HTMLElement, onContinue: () => void): HTMLDivElement;
  insertAtCursor(ta: HTMLTextAreaElement, text: string): void;
  // types/*.js: one renderer per exercise type
  renderMcq: ExRenderer<McqExercise>;
  renderSort: ExRenderer<SortExercise>;
  renderMatch: ExRenderer<MatchExercise>;
  renderOrder: ExRenderer<OrderExercise>;
  renderFill: ExRenderer<FillExercise>;
  renderSpot: ExRenderer<SpotExercise>;
  renderQuestion: ExRenderer<QuestionExercise>;
}

interface Window {
  /** Only while js/exercises/ loads (deleted by exercises.js). */
  ExercisesParts?: ExercisesParts;
}
