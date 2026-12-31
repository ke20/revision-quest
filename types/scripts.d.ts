// Public objects of the classic scripts (js/core/i18n.js, js/exercises/figures.js, js/core/packs.js…), as used by the screens
// (js/app/*.js). Declared by hand: those scripts are IIFEs that set window.X, which TypeScript cannot follow.

/* ---------- js/core/i18n.js ---------- */

type UiLang = "fr" | "en" | "es";

interface I18nApi {
  /** Interface text of the current pack language; a function entry is called with the extra arguments. */
  t(key: string, ...args: unknown[]): any;
  /** "en" or "es" are kept, anything else gives "fr". */
  setLang(lang: string): void;
  lang(): UiLang;
  /** Break ideas for a school level id (the pause screen). */
  pauseIdeas(level: string): string[];
  dict: Record<UiLang, Record<string, unknown>>;
}

/* ---------- js/exercises/figures.js ---------- */

interface FiguresApi {
  /** Computed drawing of a figure (coordinates, shapes, labels). */
  layout(fig: Figure): FigLayout;
  /** <figure class="fig"><svg…></figure>, built with the DOM only (no innerHTML). */
  build(fig: Figure, doc?: Document): HTMLElement;
  /** The player's style of course diagrams, for the figures drawn next: "classic" (the default) or "sketch". */
  setStyle(s: unknown): void;
  clip(P: number[], Q: number[], w: number, h: number, tMin: number): number[][] | null;
  /** A number written the French way ("1 250", "0,5"). */
  frNumber(n: number): string;
  MAX_AXIS_TICKS: number;
  MAX_AXIS_MARKS: number;
  tableLayout(t: Table): { caption: string; alt: string; rows: FigCell[][] };
  /** <figure class="fig fig-table"><table…></figure>, textContent only. */
  buildTable(t: Table, doc?: Document): HTMLElement;
  KINDS: string[];
  /** Colours of an area. */
  FILLS: string[];
  DIRS: string[];
  MAX_SIZE: number;
  MAX_POINTS: number;
  MAX_ITEMS: number;
  MAX_ROWS: number;
  MAX_COLS: number;
  MAX_CELL: number;
  /** Frame of a map figure (view, size, projection of [lon, lat] to grid units), null when fig is not a map. */
  mapFrame(fig: Figure): FigMap | null;
  /** Part of a polygon inside the box [0, w] × [0, h]. */
  clipPolygon(pts: number[][], w: number, h: number): number[][];
  /** Known values of figure.map. */
  MAPS: string[];
  /** Default view of a world map: [lonMin, latMin, lonMax, latMax]. */
  WORLD_VIEW: number[];
  /** Frise: length of the band in grid units, room between two pins of a row, rows of pins, limits. */
  FRISE_BAND: number;
  PIN_GAP: number;
  MAX_PIN_ROWS: number;
  MAX_PERIODS: number;
  MAX_EVENTS: number;
  MAX_FRISE_TICKS: number;
  /** Chain: blocks at most, parts of a block at most. */
  MAX_BLOCKS: number;
  MAX_PARTS: number;
  /** Animated figure: its states (points moved frame after frame, caption), fewer than 2 frames: []. */
  frameStates(fig: Figure): { points: Record<string, FigurePoint>; caption: string }[];
  /** Points between two states, t from 0 to 1. */
  lerpPoints(a: Record<string, FigurePoint>, b: Record<string, FigurePoint>, t: number): Record<string, FigurePoint>;
  MAX_FRAMES: number;
}

/* ---------- js/core/packs.js ---------- */

interface CatalogSubject { id: string; label: string; icon: string; color: string }
interface CatalogLevel { id: string; label: string; order: number }

/** A playable pack or a chapter card of the catalogue, as normalized by js/core/packs.js. */
interface CatalogPack {
  /** The path, which is the pack id: "<niveau>/<matiere>/<cours>" (+ "/<groupe>" for a group). */
  id: string;
  level: string;
  subject: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lang: UiLang;
  worldCount: number;
  /** Id of the last world (the boss) as a string, "" when unknown (a chapter "par groupes": each group has its own).
      The trophy of a chapter is computed from it without loading the pack. */
  boss: string;
  /** File to load ("packs/….js"); null for a chapter "par groupes" (only its groups are loaded). */
  file: string | null;
  /** A chapter "par groupes": its groups (each one is a playable pack). */
  groups?: CatalogPack[];
  /** A group: id of its chapter, its label and difficulty (1 to 5). */
  parent?: string;
  label?: string;
  difficulty?: number;
  /** A private course of « Mes cours » (js/core/courses.js), and when it was saved (ms). */
  mine?: boolean;
  saved?: number;
  /** A private course: the official catalogue has the same id; it changed since it was proposed. */
  official?: boolean;
  modified?: boolean;
  /** A chapter given by an adult (js/core/received.js): who gave it. */
  given?: CourseGiver;
}

/** A pack once loaded (window.registerPack): the catalogue decides its language. */
interface LoadedPack {
  id: string;
  lang: UiLang;
  documents: PackDocument[];
  worlds: World[];
}

interface PackLoadError { code: "unknown" | "network" | "invalid" | "timeout"; message: string }

interface PacksApi {
  subjects(): CatalogSubject[];
  levels(): CatalogLevel[];
  /** Catalogue cards (a grouped chapter is one card, with .groups). */
  list(): CatalogPack[];
  /** Playable packs: chapters without groups and every group. */
  units(): CatalogPack[];
  /** A chapter or a group, by id; else a chapter given to the current player (given), else a private course of
      « Mes cours » (mine: true). */
  get(id: string): CatalogPack | null;
  subject(id: string): CatalogSubject | null;
  /** A subject of the grades: a game subject, or a report-card subject without chapters (gradeSubjects). */
  gradeSubject(id: string): CatalogSubject | null;
  level(id: string): CatalogLevel | null;
  loaded(id: string): LoadedPack | null;
  load(id: string, cb: (err: PackLoadError | null, data?: LoadedPack | null) => void): void;
}

/* ---------- js/core/courses.js (window.MyCourses) ---------- */

type MyCourseReceived = { ok: true; pack: Pack; existing: CatalogPack | null; full: boolean } | { ok: false; error: string };

type MyCourseSave = { ok: true; replaced: boolean; id: string } | { ok: false; errors: string[] };

interface MyCoursesApi {
  MAX_COURSES: number;
  MAX_COURSE_CHARS: number;
  MAX_TOTAL_CHARS: number;
  MAX_CODE_CHARS: number;
  /** The code of a course for a link (#cours=…) or a .cours file: "c.<deflate-raw base64url>.<hash>". */
  encode(data: unknown): Promise<{ ok: true; code: string } | { ok: false; errors: string[] }>;
  /** Reads a code: checked like a saved course, never executed. */
  decode(code: string): Promise<MyCourseReceived>;
  /** A clean copy of a course (known keys, plain JSON), or the errors in French. maxChars: size limit of its JSON
      (default: the one of a private course). */
  check(data: unknown, maxChars?: number): { pack: Pack; errors: [] } | { pack: null; errors: string[] };
  /** Catalogue cards of the private courses, most recently saved first. */
  list(): CatalogPack[];
  /** The ones shown in « Mes cours » (an official one not modified since it was proposed is hidden). */
  shown(): CatalogPack[];
  hash(s: string): string;
  get(id: string): CatalogPack | null;
  /** A fresh copy of the course. */
  pack(id: string): Pack | null;
  /** What the game plays: a fresh copy, never executed. */
  data(id: string): LoadedPack | null;
  /** Adds a course, or replaces the one with the same id. */
  save(data: unknown, opts?: { sent?: boolean }): MyCourseSave;
  remove(id: string): boolean;
}

/* ---------- js/core/received.js (window.Received) ---------- */

/** Who gave a chapter (`from` of oas DeviceCourse): the child's family, or the teacher of one of its classes. */
interface CourseGiver { kind: "family" | "classroom"; classroomName: string | null }
/** A chapter of the server's list, without its content. */
interface ReceivedListed { id: string; path: string; version: number; updatedAt: string; from: CourseGiver }
/** A received chapter as kept in this browser: its content checked like a pack, with its path. */
interface ReceivedCourse extends ReceivedListed { pack: Pack }

interface ReceivedApi {
  /** Read the chapters given to a child (list, then the new or changed contents); true when they changed. */
  refresh(childId: string, get: (path: string) => Promise<{ status: number; body: any }>): Promise<boolean>;
  /** The chapters of a child leave this browser. */
  forget(childId: string): void;
  /** Every child's chapters leave this browser. */
  clear(): void;
  /** Called when the chapters kept here change. */
  onChange(cb: () => void): void;
  /** Catalogue cards of the current player's chapters, in the server's order. */
  list(): CatalogPack[];
  get(id: string): CatalogPack | null;
  /** What the game plays: a fresh copy, never executed. */
  data(id: string): LoadedPack | null;
  _reset(): void;
}

/* ---------- js/exercises/exercises.js (window.Exercises, built from js/exercises/common/ and types/) ---------- */

/** What an exercise reports when it is answered (on top of ExerciseResult, read by js/core/engine/api/play.js). */
interface RenderedResult extends ExerciseResult {
  /** The right answer as plain text, shown after a wrong answer. */
  answerText?: string;
  /** Trusted HTML note shown with the result. */
  message?: string;
  /** The child's first wrong answer as plain text (a mistake, sent to the parents when the player is linked). */
  given?: string;
}

interface RenderOptions {
  /** Whether the check button can be pressed (and its label); auto: the exercise answers by itself (match). */
  onReady?: (enabled: boolean, label?: string | null, auto?: boolean) => void;
  /** A second try is allowed (msg: trusted HTML). */
  onRetry?: (msg: string) => void;
  onHint?: () => void;
  onTick?: (ok: boolean) => void;
  /** The loaded pack (its documents are shown with docId). */
  data?: LoadedPack | null;
}

interface ExerciseController {
  check?: (() => void) | null;
  auto?: boolean;
}


interface SpeechApi {
  current: SpeechSynthesisUtterance | null;
  muted: string[];
  worked: string[];
  synth(): SpeechSynthesis | null;
  voices(): SpeechSynthesisVoice[];
  stop(): void;
  mute(v: SpeechSynthesisVoice): void;
  pick(lang?: string): SpeechSynthesisVoice | null;
  voice(lang: string, cb: (v: SpeechSynthesisVoice | null) => void): void;
  say(text: string, opts?: { lang?: string; rate?: number; voice?: SpeechSynthesisVoice | null; onSilent?: (v: SpeechSynthesisVoice) => void; retried?: boolean }): void;
}

interface ExercisesApi {
  render(exercise: Exercise, container: HTMLElement, onResult: (res: RenderedResult) => void, opts?: RenderOptions): ExerciseController;
  /** Escape, then fraction(a/b), **bold**, [[word|translation]], French glosses (language packs) and "- " lists. */
  rich(text: string): string;
  /** Text without the markup (for comparisons). */
  plain(text: string): string;
  escapeHtml(s: unknown): string;
  normalize(s: string): string;
  /** value: the text typed, or the boxes of the blank in their order (a fraction to complete: numerator, denominator). */
  fillAccepted(ex: FillExercise, value: string | string[]): boolean;
  /** A fill with several blanks (one answer per ___, a fraction to complete counting as one blank only when alone). */
  multiFill(ex: FillExercise): boolean;
  /** The boxes to type, in reading order, that take whole numbers only (a number keypad on phones). */
  numericBoxes(ex: FillExercise | QuestionExercise): boolean[];
  /** A fill with several blanks: is each box right? */
  fillBoxes(ex: FillExercise, typed: string[]): boolean[];
  /** A fill with several blanks: the sentence completed with the first answer of each box, fractions kept fraction(a/b). */
  fillSolution(ex: FillExercise): string;
  /** The answer typed in the boxes of a fill, as sent to the parents ("num/den"; several blanks: the completed sentence). */
  fillValue(ex: FillExercise, typed: string[]): string;
  orderAccepted(ex: OrderExercise, words: string[]): boolean;
  mcqMultiAccepted(ex: McqExercise, picked: number[]): boolean;
  findDocument(data: LoadedPack | Pack | null, ex: Exercise): PackDocument | null;
  readingScreen(doc: PackDocument, container: HTMLElement, onContinue: () => void): void;
  /** The card of a document, as shown over a question ("read-card read-inline") or on the reading screen ("read-card"). */
  docCard(doc: PackDocument, cls: string): HTMLElement;
  closeText(): void;
  /** The comparable form of a typed answer (lang "en": English short forms expanded). */
  answerKey(s: string, lang?: string): string;
  questionAccepted(ex: QuestionExercise, value: string, lang?: string): boolean;
  /** An answer written fraction(a/b) and nothing else, or null (a question whose answers all are: two boxes). */
  answerFraction(answer: unknown): { num: string; den: string } | null;
  /** A typed text with its "a/b" drawn as fractions (escaped HTML), or "" when it has none. */
  typedFractions(text: string): string;
  pickVoice(voices: SpeechSynthesisVoice[], lang?: string, exclude?: string[]): SpeechSynthesisVoice | null;
  voiceQuality(v: SpeechSynthesisVoice): number;
  voiceKey(v: SpeechSynthesisVoice): string;
  speech: SpeechApi;
  countWords(s: string): number;
  /** cb(key) each time a translation bubble opens (key = "word|translation"). */
  initTranslations(cb: (key: string) => void): void;
  closeBubble(): void;
}

/* js/core/sync.js: synchronisation with the server (window.Sync) */
/** off: no server or player not linked; locked: the child must unlock this device (step 5b); unlinked: the link was removed. */
type SyncStatus = "off" | "syncing" | "ok" | "pending" | "offline" | "locked" | "unlinked" | "error";
/** A local player linked to a child of the server, and the last version of the server's copy merged here. */
interface SyncLink {
  childId: string;
  version: number;
  /** Saved here since the last write the server took: never wiped before it is sent. */
  dirty?: boolean;
}
/** « Terminer ma session » (locked here even offline): ended; kept (shared post, the copy could not be sent and stays, locked). */
type SyncEndResult = "ended" | "kept";
/** A parent's code, or the child's card (QR secret or short code) with the child's code. */
interface SyncPairing {
  pairingCode?: string;
  card?: string;
  pin?: string;
  /** Shared device (school, library): several families, each child behind its code. */
  shared?: boolean;
}
interface SyncPairResult {
  ok: boolean;
  /** The linked local player. */
  profileId?: string;
  /** French message for the player. */
  error?: string;
  /** Card and wrong child's code: attempts left with this card. */
  attemptsLeft?: number;
  /** Class post: the pupil is blocked after too many wrong codes (its teacher or a parent picks a new code). */
  blocked?: boolean;
}
/** The kind of the child's code that goes with a card (oas CardLookup). */
interface SyncCardLookup {
  ok: boolean;
  pinKind?: "emoji2" | "emoji3" | "digits" | "mixed";
  /** French message for the player. */
  error?: string;
  /** The card is not known (wrong short code, or a card replaced or disabled). */
  unknown?: boolean;
}
/** A class of a class post (oas DeviceClassroom): the list pupils pick their name from. */
interface DeviceClassroom {
  id: string;
  name: string;
  pupils: ClassPupil[];
}
/** A pupil in the list of a class post: the name its parents chose for the class, never its pseudo. */
interface ClassPupil {
  childId: string;
  displayName: string;
  hasPin: boolean;
  pinKind: "emoji2" | "emoji3" | "digits" | "mixed";
  blocked: boolean;
}
/** Preparing a class post with a teacher's code: the class added, or a French message. */
interface SyncPostResult {
  ok: boolean;
  classroom?: DeviceClassroom;
  error?: string;
}
/** A child linked to this device (oas DeviceChild). */
interface DeviceChild {
  id: string;
  pseudo: string;
  level: string;
  avatar: string;
  unlocked: boolean;
  hasPin: boolean;
  pinKind: "emoji2" | "emoji3" | "digits" | "mixed";
  /** Class post: the class the child opened its game from (it comes back through that list); null or absent otherwise. */
  classroomId?: string | null;
}
/* ---------- grades of a child (oas/schemas/grade.yaml), read by the game on a family device ---------- */

type GradePeriodKind = "trimester" | "semester" | "none";
type GradeTrend = "up" | "down" | "stable" | null;
interface GradePeriods { kind: GradePeriodKind; ends: string[]; custom: boolean }
/** A grade of a test: value and classAverage on outOf. */
interface GradeEntry {
  id: string;
  subject: string;
  date: string;
  value: number;
  outOf: number;
  coefficient: number;
  classAverage: number | null;
  label: string | null;
  period: number;
}
interface GradeSubjectPeriod { period: number; average: number | null; classAverage: number | null; comparableAverage: number | null; source: "grades" | "report" | null }
interface GradeSubjectSummary { subject: string; periods: GradeSubjectPeriod[]; yearAverage: number | null; trend: GradeTrend }
/** The general average of a month (oas MonthAverage), all on /20. */
interface GradeMonth { month: string; average: number | null; classAverage: number | null; comparableAverage: number | null; runningAverage: number | null; runningClassAverage: number | null; runningComparableAverage: number | null }
interface GradeBook {
  year: number;
  years: number[];
  periods: GradePeriods;
  grades: GradeEntry[];
  subjects: GradeSubjectSummary[];
  overall: GradeMonth[];
}
type GradeBookResult = { ok: true; book: GradeBook } | { ok: false; reason: "locked" | "unavailable" | "offline" | "error" };

/* ---------- js/core/grades.js (window.Grades) ---------- */

interface GradeChartPlot { left: number; right: number; top: number; bottom: number }
interface SubjectChart {
  width: number;
  height: number;
  plot: GradeChartPlot;
  yTicks: { y: number; label: string }[];
  /** Month starts that have room for their name. */
  months: { x: number; label: string }[];
  /** The periods of the year: their span and name ("" for a single period). */
  bands: { x1: number; x2: number; label: string }[];
  /** The child's grades on /20, oldest first, and the class averages of the tests that have one. */
  points: { x: number; y: number; grade: GradeEntry }[];
  classPoints: { x: number; y: number; grade: GradeEntry }[];
  line: string;
  classLine: string;
}
interface OverallChart {
  width: number;
  height: number;
  plot: GradeChartPlot;
  yTicks: { y: number; label: string }[];
  /** One column per month; data: the server's average of that month, null for a month to come. */
  columns: { x1: number; x2: number; x: number; label: string; month: string; data: GradeMonth | null }[];
  points: { x: number; y: number }[];
  monthLine: string;
  runningLine: string;
  runningClassLine: string;
  /** The height of a value on /20. */
  y(v: number): number;
}
interface GradesApi {
  MIN_LEVEL_ORDER: number;
  /** « Mes notes » is shown: family device, child linked and unlocked, 6e or above. */
  canShow(device: { available: boolean; paired: boolean; shared: boolean }, child: DeviceChild | null): boolean;
  num(n: number): string;
  trendWords(trend: GradeTrend): { icon: string; text: string; cls: "up" | "down" | "flat" } | null;
  classWords(mine: number | null, cls: number | null): { text: string; cls: "above" | "level" | "below" } | null;
  lastWithClass(s: GradeSubjectSummary): GradeSubjectPeriod | null;
  periodName(kind: GradePeriodKind, n: number): string;
  yearLabel(year: number): string;
  monthLong(month: string): string;
  dayLong(day: string): string;
  onTwenty(value: number, outOf: number): number;
  subjectChart(grades: GradeEntry[], periods: GradePeriods, year: number, width: number, height?: number): SubjectChart;
  overallChart(overall: GradeMonth[], year: number, width: number, height?: number): OverallChart;
}

/** A mistake or a session waiting to be sent (oas MistakeEvent, SessionEvent). */
interface GameEvent {
  id: string;
  type: "mistake" | "session";
  at: string;
  pack: string;
  exercise?: string;
  given?: string;
  world?: string;
  seconds?: number;
  /** Session: exercises answered, and right at the first try (absent in events queued by an older game). */
  answered?: number;
  correct?: number;
}
interface SyncApi {
  /** The pictures of an emoji2 / emoji3 code, in grid order. */
  PIN_EMOJI: string[];
  /** Ask the server once (GET /api/health); true: the sync is on for this page. */
  detect(): Promise<boolean>;
  available(): boolean;
  status(): SyncStatus;
  onStatus(cb: (status: SyncStatus) => void): void;
  isLinked(profileId: string): boolean;
  /** The server child linked to this player, or null. */
  childOf(profileId: string): string | null;
  pair(fields: SyncPairing, profileId: string | null): Promise<SyncPairResult>;
  /** The kind of the child's code that goes with a card (QR secret or short code). */
  cardPinKind(card: string): Promise<SyncCardLookup>;
  sync(profileId: string): Promise<void>;
  /** This device is a shared post (school, library). */
  isShared(): boolean;
  /** The children of this device as the server last listed them (null: not asked yet, or no device). */
  deviceChildren(): DeviceChild[] | null;
  refreshDevice(): Promise<DeviceChild[] | null>;
  /** The linked player types its code on this device. */
  asksPin(profileId: string): boolean;
  /** The local player linked to this child, or null. */
  playerOf(childId: string): string | null;
  unlock(childId: string, pin: string): Promise<SyncPairResult>;
  /** This browser holds a device key (a family device, a shared post or a class post). */
  isPaired(): boolean;
  /** A code of 8 characters as typed (lower case, dash, spaces), or null. */
  typedCode(typed: string): string | null;
  /** Prepare this computer as a post of a class, with a teacher's post code (another class: added). */
  prepareClassPost(code: string, label: string): Promise<SyncPostResult>;
  /** The classes of this class post as the server last listed them (null: not asked yet, or not a class post). */
  classrooms(): DeviceClassroom[] | null;
  refreshClassrooms(): Promise<DeviceClassroom[] | null>;
  /** A pupil opens its game from the list of its class, with its own code. */
  unlockPupil(classroomId: string, childId: string, pin: string): Promise<SyncPairResult>;
  endSession(): Promise<SyncEndResult>;
  removeChild(profileId: string): Promise<boolean>;
  forgetDevice(): Promise<boolean>;
  /** Minutes before the current player is locked (null: no code asked here). */
  minutesLeft(): number | null;
  /** True when the current player's unlock just ended. */
  checkExpiry(): boolean;
  /** Queue a wrong answer of a linked player (nothing for a player that is not linked). */
  recordMistake(profileId: string, pack: string, exercise: string, given: string): void;
  /** Queue a world played by a linked player (startedAt, endedAt: ms). */
  recordSession(profileId: string, pack: string, world: string, startedAt: number, endedAt: number, answered: number, correct: number): void;
  /** Events waiting to be sent for this player. */
  pendingEvents(profileId: string): number;
  /** The grade book of a child for the current school year, read from the server each time (never kept). */
  grades(childId: string): Promise<GradeBookResult>;
  _reset(): void;
  _keepAlive(): void;
}
