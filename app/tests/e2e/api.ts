// L'API simulée des tests de bout en bout : un petit état en mémoire, des réponses typées par le contrat (une réponse
// qui s'en écarte ne compile pas : vue-tsc vérifie aussi les tests). Un appel non prévu fait échouer le test.
import { expect, type Page, type Route } from "@playwright/test";
import type { components } from "../../src/api/schema";
import { defaultEnds, GRADE_SUBJECTS, hasGrades, onTwenty, periodCount, periodOf, schoolYearOf } from "../../src/grades";
import { todayInParis } from "../../src/progress";

type S = components["schemas"];

export const ADULT: S["Adult"] = { id: "6f1c2d3e-4b5a-4c6d-8e7f-9a0b1c2d3e4f", email: "parent@example.org", role: "parent", createdAt: "2026-12-01T09:00:00Z", privacyAcceptedAt: "2026-12-01T09:01:00Z" };

/** Un compte enseignant. */
export const TEACHER: S["Adult"] = { id: "8e9f0a1b-2c3d-4e5f-8a6b-7c8d9e0f1a2b", email: "enseignante@example.org", role: "teacher", createdAt: "2026-12-01T09:00:00Z", privacyAcceptedAt: "2026-12-01T09:01:00Z" };

export function child(id: string, pseudo: string, level: S["Level"] = "cm2", avatar: S["Avatar"] = "🦊"): S["Child"] {
  return { id, pseudo, level, avatar, hasPin: false, pinKind: "digits", createdAt: "2026-12-01T09:02:00Z", guardians: [{ adultId: ADULT.id, emailHint: "p•••@example.org", since: "2026-12-01T09:02:00Z" }], classrooms: [], pendingDeletion: null };
}

export const LEO = child("0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60", "Léo");

/** Un exercice réel du jeu (packs/cm2/francais/accord-sujet-verbe.js, premier monde). */
export const PACK = "cm2/francais/accord-sujet-verbe";
export const EXERCISE = "ae931ff5-fbc7-4387-8239-94f8b18750c9";

export function progressOf(c: S["Child"], today: string): S["ChildProgress"] {
  return {
    child: c,
    save: null,
    worlds: [
      { pack: PACK, world: "nom-noyau", stars: 3, accuracy: 0.75, completed: true, firstCompletedAt: today + "T08:10:00Z", updatedAt: today + "T08:10:00Z" },
      { pack: PACK, world: "sujet-simple", stars: 5, accuracy: 1, completed: true, firstCompletedAt: today + "T08:00:00Z", updatedAt: today + "T08:00:00Z" },
    ],
    mistakes: [{ id: "5d2c1b0a-9e8f-4a7b-8c6d-5e4f3a2b1c0d", type: "mistake", at: today + "T08:05:00Z", pack: PACK, exercise: EXERCISE, given: "le canapé" }],
    playTime: [{ day: today, seconds: 1500 }],
  };
}

export interface ApiState {
  adult: S["Adult"] | null;
  children: S["Child"][];
  progress: Record<string, S["ChildProgress"]>;
  /** Les erreurs plus anciennes, rendues par `before`. */
  older: Record<string, S["MistakeEvent"][]>;
  /** Par enfant, les chiffres par chapitre rendus par GET /chapter-stats (quelle que soit la période). */
  stats: Record<string, S["ChapterStat"][]>;
  /** Par enfant, le temps de jeu par jour rendu par GET /activity (par défaut : celui du suivi). */
  activity: Record<string, S["ChildActivity"]>;
  /** Les appareils reliés, par enfant. */
  devices: Record<string, S["Device"][]>;
  /** Les invitations en attente envoyées pour chaque enfant. */
  invitations: Record<string, S["Invitation"][]>;
  /** Les invitations reçues à l'adresse du compte, et l'enfant que chacune fait suivre. */
  received: { invitation: S["ReceivedInvitation"]; child: S["Child"] }[];
  /** Les classes de l'adulte (enseignant). */
  classrooms: S["ClassroomDetail"][];
  /** Les classes d'autres enseignants, par leur code : un parent y rattache son enfant (`names` : noms déjà pris). */
  joinable: Joinable[];
  /** Par classe, le suivi de la classe (chiffres par élève et par chapitre, exercices les plus ratés, dernier jour
      joué par élève) ; les élèves viennent de la classe. */
  classProgress: Record<string, ClassProgressInit>;
  /** Par élève (`<classe>/<enfant>`), son suivi pour l'enseignant, ses chiffres par chapitre et ses erreurs. */
  pupils: Record<string, { progress: S["ClassroomChildProgress"]; stats?: S["ChapterStat"][]; mistakes?: S["MistakeEvent"][] }>;
  /** Par classe, ses postes (ordinateurs de l'école). */
  posts: Record<string, S["ClassroomPost"][]>;
  /** Vrai : la création d'un code de poste répond 429 (limite de 20 par heure atteinte). */
  postCodesExhausted: boolean;
  /** Par enfant, ses notes d'une année scolaire (le carnet est calculé comme le serveur). */
  grades: Record<string, GradeYear>;
  /** Les chapitres que l'adulte voit, avec leur contenu (le plus récent d'abord pour la liste). */
  courses: S["CourseDetail"][];
  /** Les jetons d'assistant en cours, du plus récent au plus ancien. */
  assistantTokens: S["AssistantToken"][];
  requests: { method: string; path: string; query: string; body: unknown }[];
}

const json = (route: Route, status: number, body?: unknown) =>
  route.fulfill({ status, contentType: status >= 400 ? "application/problem+json" : "application/json", body: body === undefined ? "" : JSON.stringify(body) });
const problem = (status: number, type = "about:blank", extra: object = {}) => ({ type, title: "Erreur", status, ...extra });

/** L'adresse masquée, comme le serveur (Email::hint()). */
const hint = (email: string): string => email.slice(0, 1) + "•••" + email.slice(email.lastIndexOf("@"));

/** Le secret rendu par la création d'un jeton d'assistant. */
export const ASSISTANT_TOKEN = "rq_at_" + "Zk3".repeat(14) + "Q";

/** Un autre parent, pour un enfant suivi à deux. */
export const OTHER: S["Guardian"] = { adultId: "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d", emailHint: "a•••@example.org", since: "2026-12-02T09:00:00Z" };

/** Le suivi simulé d'une classe : ce que GET /classrooms/{id}/progress rend en plus des élèves. */
export interface ClassProgressInit { chapters?: S["ClassroomChapterStat"][]; missedExercises?: S["MissedExercise"][]; lastPlayedOn?: Record<string, string> }

/** Une classe d'un autre enseignant, trouvée par son code. */
export interface Joinable { id: string; code: string; preview: S["ClassroomPreview"]; names: string[] }

/** Les codes donnés aux classes créées, puis à chaque changement de code, dans l'ordre. */
export const JOIN_CODES = ["K7P2QX", "M4R8TW", "B3N6HZ", "Q9C5DV"];

/** Les notes simulées d'un enfant sur une année scolaire. */
export interface GradeYear { year: number; periods: S["Periods"]; grades: S["Grade"][]; reports: S["ReportAverage"][] }

/** Une année sans note, découpée en trimestres par défaut. */
export function gradeYear(year: number, grades: Omit<S["Grade"], "period">[] = [], reports: S["ReportAverage"][] = []): GradeYear {
  const periods: S["Periods"] = { kind: "trimester", ends: defaultEnds(year, "trimester"), custom: false };
  return { year, periods, grades: grades.map((g) => ({ ...g, period: periodOf(periods, g.date) })), reports };
}

const round2 = (n: number): number => Math.round(n * 100) / 100;
const weighted = (values: [number, number][]): number | null => {
  const weights = values.reduce((s, [, w]) => s + w, 0);
  return weights > 0 ? values.reduce((s, [v, w]) => s + v * w, 0) / weights : null;
};
const averageOf = (grades: S["Grade"][]): number | null => weighted(grades.map((g) => [onTwenty(g.value, g.outOf), g.coefficient]));

/** Le carnet d'une année, calculé comme GradeBook côté serveur. */
export function gradeBookOf(y: GradeYear): S["GradeBook"] {
  const grades = [...y.grades].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)).map((g) => ({ ...g, period: periodOf(y.periods, g.date) }));
  const subjects = GRADE_SUBJECTS.flatMap((subject): S["SubjectSummary"][] => {
    const own = grades.filter((g) => g.subject === subject);
    const reports = y.reports.filter((r) => r.subject === subject);
    if (!own.length && !reports.length) return [];
    const periods = Array.from({ length: periodCount(y.periods.kind) }, (_, i) => {
      const period = i + 1;
      const report = reports.find((r) => r.period === period);
      if (report) return { period, average: round2(report.value), classAverage: report.classAverage, comparableAverage: report.classAverage === null ? null : round2(report.value), source: "report" as const };
      const inPeriod = own.filter((g) => g.period === period);
      if (!inPeriod.length) return { period, average: null, classAverage: null, comparableAverage: null, source: null };
      const compared = withClass(inPeriod);
      const classes = weighted(compared.map((g): [number, number] => [onTwenty(g.classAverage ?? 0, g.outOf), g.coefficient]));
      const comparable = averageOf(compared);
      return { period, average: round2(averageOf(inPeriod) ?? 0), classAverage: classes === null ? null : round2(classes), comparableAverage: comparable === null ? null : round2(comparable), source: "grades" as const };
    });
    const known = periods.flatMap((p) => (p.average === null ? [] : [p.average]));
    let trend: S["SubjectSummary"]["trend"] = null;
    if (own.length > 3) {
      const gap = round2((averageOf(own.slice(-3)) ?? 0) - (averageOf(own.slice(Math.max(0, own.length - 6), own.length - 3)) ?? 0));
      trend = gap >= 1 ? "up" : gap <= -1 ? "down" : "stable";
    }
    return [{ subject, periods, yearAverage: known.length ? round2(known.reduce((a, b) => a + b, 0) / known.length) : null, trend }];
  });
  return { year: y.year, years: [y.year], periods: y.periods, grades, reportAverages: y.reports, subjects, overall: overallOf(y.year, grades) };
}

/** Les devoirs qui ont une moyenne de classe : la moyenne de l'enfant sur eux se compare à celle de la classe. */
const withClass = (grades: S["Grade"][]): S["Grade"][] => grades.filter((g) => g.classAverage !== null);

/** La moyenne des moyennes des matières (sans coefficient entre matières) ; class : celle des moyennes de classe. */
function general(grades: S["Grade"][], cls: boolean): number | null {
  const bySubject = new Map<string, [number, number][]>();
  for (const g of grades) {
    const value = cls ? (g.classAverage === null ? null : onTwenty(g.classAverage, g.outOf)) : onTwenty(g.value, g.outOf);
    if (value !== null) bySubject.set(g.subject, [...(bySubject.get(g.subject) ?? []), [value, g.coefficient]]);
  }
  const averages = [...bySubject.values()].flatMap((v) => { const a = weighted(v); return a === null ? [] : [a]; });
  return averages.length ? round2(averages.reduce((a, b) => a + b, 0) / averages.length) : null;
}

/** La moyenne générale de chaque mois, comme GradeBook::overall() : de septembre au dernier mois noté ou au mois en
    cours. */
function overallOf(year: number, grades: S["Grade"][]): S["MonthAverage"][] {
  if (!grades.length) return [];
  const today = todayInParis();
  let last = grades.map((g) => g.date.slice(0, 7)).sort().at(-1) as string;
  if (schoolYearOf(today) === year && today.slice(0, 7) > last) last = today.slice(0, 7);
  const months: S["MonthAverage"][] = [];
  for (let i = 0; i < 12; i++) {
    const month = new Date(Date.UTC(year, 8 + i, 1)).toISOString().slice(0, 7);
    if (month > last) break;
    const inMonth = grades.filter((g) => g.date.slice(0, 7) === month);
    const since = grades.filter((g) => g.date.slice(0, 7) <= month);
    months.push({
      month,
      average: general(inMonth, false),
      classAverage: general(inMonth, true),
      comparableAverage: general(withClass(inMonth), false),
      runningAverage: general(since, false),
      runningClassAverage: general(since, true),
      runningComparableAverage: general(withClass(since), false),
    });
  }
  return months;
}

/** Une classe de l'adulte, sans ses élèves (Classroom). */
const summary = (c: S["ClassroomDetail"]): S["Classroom"] => ({ id: c.id, name: c.name, subjects: c.subjects, joinCode: c.joinCode, createdAt: c.createdAt, childCount: c.childCount });

/** Simule l'API pour cette page ; rend l'état, que le test lit et modifie. */
export async function mockApi(page: Page, init: Partial<ApiState> = {}): Promise<ApiState> {
  const state: ApiState = { adult: ADULT, children: [], progress: {}, older: {}, stats: {}, activity: {}, devices: {}, invitations: {}, received: [], classrooms: [], joinable: [], classProgress: {}, pupils: {}, posts: {}, postCodesExhausted: false, grades: {}, courses: [], assistantTokens: [], requests: [], ...init };
  let codes = 0;
  const nextCode = (): string => JOIN_CODES[codes++ % JOIN_CODES.length] as string;
  /** Change un enfant dans la liste et dans son suivi. */
  const setChild = (id: string, change: Partial<S["Child"]>) => {
    state.children = state.children.map((c) => (c.id === id ? { ...c, ...change } : c));
    const p = state.progress[id];
    if (p) state.progress[id] = { ...p, child: { ...p.child, ...change } };
  };
  /** Les destinataires d'un chapitre, nommés comme le serveur : pseudo pour un parent, nom dans la classe pour un
      enseignant. */
  const recipientsOf = (r: S["CourseRecipients"]): Pick<S["Course"], "children" | "classrooms"> => ({
    children: r.childIds.map((childId) => ({
      childId,
      name: state.children.find((c) => c.id === childId)?.pseudo ?? state.classrooms.flatMap((c) => c.children).find((m) => m.childId === childId)?.displayName ?? "?",
    })),
    classrooms: r.classroomIds.map((classroomId) => ({ classroomId, name: state.classrooms.find((c) => c.id === classroomId)?.name ?? "?" })),
  });
  /** Un chapitre sans son contenu (Course). */
  const courseOf = (c: S["CourseDetail"]): S["Course"] => {
    const { content: _content, ...rest } = c;
    void _content;
    return rest;
  };
  /** Les notes : /children/{id}/grades[/{id}], /grade-years/{année}, /report-averages/{année}/{période}/{matière}. */
  const grades = (route: Route, method: string, childId: string, gradeId: string, kind: string, rest: string, body: Record<string, unknown> | undefined) => {
    const c = state.children.find((x) => x.id === childId);
    if (!c) return json(route, 404, problem(404));
    // avant la 6e, comme le serveur : lire et supprimer seulement
    const write = method === "POST" || method === "PATCH" || method === "PUT";
    if (!hasGrades(c.level) && write) return json(route, 409, problem(409, "/problems/grades-unavailable"));
    const y = state.grades[childId] ?? gradeYear(schoolYearOf(todayInParis()));
    state.grades[childId] = y;
    if (kind === "grades" && !rest && method === "GET") return json(route, 200, gradeBookOf(y));
    if (kind === "grades" && !rest && method === "POST") {
      const b = body as { subject: S["GradeSubject"]; date: string; value: number; outOf?: number; coefficient?: number; classAverage?: number; label?: string };
      const outOf = b.outOf ?? 20;
      if (b.value > outOf) return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "value", message: "La note est entre 0 et le barème." }] }));
      const created: S["Grade"] = { id: crypto.randomUUID(), subject: b.subject, date: b.date, value: b.value, outOf, coefficient: b.coefficient ?? 1, classAverage: b.classAverage ?? null, label: b.label ?? null, period: periodOf(y.periods, b.date) };
      y.grades.push(created);
      return json(route, 201, created);
    }
    if (kind === "grades" && gradeId) {
      const i = y.grades.findIndex((g) => g.id === gradeId);
      if (i < 0) return json(route, 404, problem(404));
      if (method === "DELETE") { y.grades.splice(i, 1); return json(route, 204); }
      const changed = { ...(y.grades[i] as S["Grade"]), ...(body as Partial<S["Grade"]>) };
      y.grades[i] = { ...changed, period: periodOf(y.periods, changed.date) };
      return json(route, 200, y.grades[i]);
    }
    if (kind === "grade-years" && method === "PUT") {
      const b = body as { kind: S["PeriodKind"]; ends?: string[] };
      if (b.kind !== y.periods.kind) y.reports = [];
      y.periods = { kind: b.kind, ends: b.ends ?? defaultEnds(y.year, b.kind), custom: true };
      return json(route, 204);
    }
    const r = rest.match(/^\/(\d+)\/(\d+)\/([a-z-]+)$/);
    if (kind === "report-averages" && r) {
      const period = Number(r[2]);
      const subject = r[3] as S["GradeSubject"];
      y.reports = y.reports.filter((x) => !(x.subject === subject && x.period === period));
      if (method === "PUT") {
        const b = body as { value: number; classAverage?: number };
        y.reports.push({ subject, period, value: b.value, classAverage: b.classAverage ?? null });
      }
      return json(route, 204);
    }
    expect.soft(method + " " + kind + rest, "appel non simulé").toBe("(aucun)");
    return json(route, 500, problem(500));
  };
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname.slice("/api".length);
    const body = req.postData() ? JSON.parse(req.postData() as string) : undefined;
    state.requests.push({ method: req.method(), path, query: new URL(req.url()).search, body });
    const key = req.method() + " " + path.replace(/[0-9a-f-]{36}/g, "{id}");
    const id = path.match(/[0-9a-f-]{36}/)?.[0] ?? "";
    /** Le second id d'une adresse qui en a deux (/classrooms/{id}/children/{id}). */
    const second = path.match(/[0-9a-f-]{36}/g)?.[1] ?? "";

    if (key === "POST /auth/link") return json(route, 202);
    if (!state.adult) return json(route, 401, problem(401));
    if (req.method() === "GET" && path.startsWith("/classroom-codes/")) {
      if (state.adult.role !== "parent") return json(route, 403, problem(403, "/problems/wrong-role"));
      const code = path.slice("/classroom-codes/".length).replace("-", "").toUpperCase();
      const j = state.joinable.find((x) => x.code === code);
      return j ? json(route, 200, j.preview) : json(route, 404, problem(404));
    }
    const gradePath = path.match(/^\/children\/[0-9a-f-]{36}\/(grades|grade-years|report-averages)(\/.*)?$/);
    if (gradePath) return grades(route, req.method(), id, second, gradePath[1] as string, gradePath[2] ?? "", body);
    switch (key) {
      case "GET /me": return json(route, 200, state.adult);
      case "PATCH /me": state.adult = { ...state.adult, privacyAcceptedAt: "2026-12-09T08:00:00Z" }; return json(route, 200, state.adult);
      case "PUT /me/role": {
        const mine = hint(state.adult.email);
        const wrote = state.courses.some((c) => c.authorHint === mine);
        if (state.adult.role !== body.role && (state.children.length > 0 || state.classrooms.length > 0 || wrote)) return json(route, 409, problem(409, "/problems/role-locked"));
        state.adult = { ...state.adult, role: body.role };
        return json(route, 200, state.adult);
      }
      case "POST /auth/logout": state.adult = null; return json(route, 204);
      case "GET /children": return json(route, 200, state.children);
      case "POST /children": {
        if (state.adult.role !== "parent") return json(route, 403, problem(403, "/problems/wrong-role"));
        if (state.children.length >= 20) return json(route, 409, problem(409, "/problems/too-many-children"));
        if (!body.pseudo) return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "pseudo", message: "Le pseudo est obligatoire." }] }));
        const created = child(crypto.randomUUID(), body.pseudo, body.level, body.avatar);
        state.children.push(created);
        return json(route, 201, created);
      }
      case "PATCH /children/{id}": {
        const i = state.children.findIndex((c) => c.id === id);
        if (i < 0) return json(route, 404, problem(404));
        state.children[i] = { ...(state.children[i] as S["Child"]), ...body };
        return json(route, 200, state.children[i]);
      }
      case "GET /children/{id}/progress": {
        const p = state.progress[id];
        if (!p) return json(route, 404, problem(404));
        const before = new URL(req.url()).searchParams.get("before");
        return json(route, 200, before ? { ...p, mistakes: (state.older[id] ?? []).filter((m) => m.at < before) } : p);
      }
      case "DELETE /children/{id}": {
        const c = state.children.find((x) => x.id === id);
        if (!c) return json(route, 404, problem(404));
        if (c.guardians.length > 1) {
          const pending: S["PendingDeletion"] = { requestedBy: state.adult.id, requestedAt: "2026-12-09T10:00:00Z", deleteAt: "2026-12-23T10:00:00Z" };
          setChild(id, { pendingDeletion: pending });
          return json(route, 202, pending);
        }
        state.children = state.children.filter((x) => x.id !== id);
        delete state.progress[id];
        return json(route, 204);
      }
      case "POST /children/{id}/deletion/cancel": setChild(id, { pendingDeletion: null }); return json(route, 204);
      case "DELETE /children/{id}/guardians/me": {
        const c = state.children.find((x) => x.id === id);
        if (!c) return json(route, 404, problem(404));
        if (c.guardians.length < 2) return json(route, 409, problem(409, "/problems/last-guardian"));
        state.children = state.children.filter((x) => x.id !== id);
        return json(route, 204);
      }
      case "GET /me/export": {
        const data: S["Export"] = { exportedAt: "2026-12-09T10:00:00Z", adult: state.adult, children: [], classrooms: state.classrooms.map((c) => ({ ...summary(c), posts: [] })), courses: [], assistantTokens: state.assistantTokens };
        return route.fulfill({ status: 200, contentType: "application/json", headers: { "Content-Disposition": 'attachment; filename="revision-quest-export.json"' }, body: JSON.stringify(data) });
      }
      case "GET /me/assistant-tokens": return json(route, 200, state.assistantTokens);
      case "POST /me/assistant-tokens": {
        const label = String(body.label ?? "").trim();
        if (!label) return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "label", message: "Le nom est obligatoire." }] }));
        if (state.assistantTokens.length >= 5) return json(route, 409, problem(409, "/problems/too-many-assistant-tokens"));
        const created: S["AssistantTokenCreated"] = { id: crypto.randomUUID(), label, token: ASSISTANT_TOKEN, createdAt: "2026-12-09T10:00:00Z", expiresAt: "2027-03-09T10:00:00Z" };
        state.assistantTokens = [{ id: created.id, label, createdAt: created.createdAt, expiresAt: created.expiresAt, lastUsedAt: null }, ...state.assistantTokens];
        return json(route, 201, created);
      }
      case "DELETE /me/assistant-tokens/{id}": {
        if (!state.assistantTokens.some((t) => t.id === id)) return json(route, 404, problem(404));
        state.assistantTokens = state.assistantTokens.filter((t) => t.id !== id);
        return json(route, 204);
      }
      case "DELETE /me": {
        const result: S["AccountDeletion"] = {
          deletedChildren: state.children.filter((c) => c.guardians.length === 1).map((c) => c.id),
          keptChildren: state.children.filter((c) => c.guardians.length > 1).map((c) => c.id),
        };
        state.adult = null;
        state.children = [];
        return json(route, 200, result);
      }
      case "GET /children/{id}/chapter-stats": {
        if (!state.progress[id]) return json(route, 404, problem(404));
        const days = new URL(req.url()).searchParams.get("days");
        const result: S["ChapterStats"] = { days: days === "7" ? 7 : days === "30" ? 30 : null, chapters: state.stats[id] ?? [] };
        return json(route, 200, result);
      }
      case "GET /children/{id}/activity": {
        if (!state.progress[id]) return json(route, 404, problem(404));
        const activity: S["ChildActivity"] = state.activity[id] ?? { days: [...(state.progress[id]?.playTime ?? [])].sort((a, b) => (a.day < b.day ? -1 : 1)) };
        return json(route, 200, activity);
      }
      case "GET /children/{id}/mistakes": {
        const p = state.progress[id];
        if (!p) return json(route, 404, problem(404));
        const q = new URL(req.url()).searchParams;
        const before = q.get("before");
        const all = [...p.mistakes, ...(state.older[id] ?? [])].filter((m) => m.pack === q.get("pack") && (!before || m.at < before));
        const page: S["MistakePage"] = { mistakes: all };
        return json(route, 200, page);
      }
      case "GET /children/{id}/devices": return json(route, 200, state.devices[id] ?? []);
      case "GET /children/{id}/invitations": return json(route, 200, state.invitations[id] ?? []);
      case "POST /children/{id}/invitations": {
        const c = state.children.find((x) => x.id === id) ?? state.progress[id]?.child;
        if (!c) return json(route, 404, problem(404));
        const email = String(body.email).trim().toLowerCase();
        if (!email.includes("@")) return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "email", message: "Cette valeur n'est pas une adresse email valide." }] }));
        if (email === state.adult.email) return json(route, 409, problem(409, "/problems/already-guardian"));
        const sent = state.invitations[id] ?? [];
        const again = sent.find((i) => i.emailHint === hint(email));
        if (!again && c.guardians.length + sent.length >= 4) return json(route, 409, problem(409, "/problems/too-many-guardians"));
        const invitation: S["Invitation"] = { id: again?.id ?? crypto.randomUUID(), emailHint: hint(email), invitedBy: state.adult.id, createdAt: "2026-12-09T10:00:00Z", expiresAt: "2026-12-16T10:00:00Z" };
        state.invitations[id] = [...sent.filter((i) => i.id !== invitation.id), invitation];
        return json(route, 201, invitation);
      }
      case "GET /me/invitations": return json(route, 200, state.received.map((r) => r.invitation));
      case "POST /invitations/{id}/accept": {
        const r = state.received.find((x) => x.invitation.id === id);
        if (!r) return json(route, 404, problem(404));
        if (state.adult.role !== "parent") return json(route, 403, problem(403, "/problems/wrong-role"));
        if (state.children.length >= 20) return json(route, 409, problem(409, "/problems/too-many-children"));
        state.received = state.received.filter((x) => x !== r);
        state.children.push(r.child);
        return json(route, 200, r.child);
      }
      case "DELETE /invitations/{id}": {
        const count = () => state.received.length + Object.values(state.invitations).flat().length;
        const before = count();
        state.received = state.received.filter((x) => x.invitation.id !== id);
        for (const childId of Object.keys(state.invitations)) state.invitations[childId] = (state.invitations[childId] ?? []).filter((i) => i.id !== id);
        return before === count() ? json(route, 404, problem(404)) : json(route, 204);
      }
      case "GET /classrooms": return json(route, 200, state.classrooms.map(summary));
      case "POST /classrooms": {
        if (state.adult.role !== "teacher") return json(route, 403, problem(403, "/problems/wrong-role"));
        if (state.classrooms.length >= 30) return json(route, 409, problem(409, "/problems/too-many-classrooms"));
        if (!String(body.name).trim()) return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "name", message: "Le nom est obligatoire." }] }));
        const created: S["ClassroomDetail"] = { id: crypto.randomUUID(), name: body.name, subjects: body.subjects, joinCode: nextCode(), createdAt: "2026-12-14T10:00:00Z", childCount: 0, children: [] };
        state.classrooms.push(created);
        return json(route, 201, summary(created));
      }
      case "GET /classrooms/{id}": {
        const c = state.classrooms.find((x) => x.id === id);
        return c ? json(route, 200, c) : json(route, 404, problem(404));
      }
      case "PATCH /classrooms/{id}":
      case "POST /classrooms/{id}/join-code": {
        const c = state.classrooms.find((x) => x.id === id);
        if (!c) return json(route, 404, problem(404));
        const changed = key.startsWith("PATCH") ? { ...c, name: body.name } : { ...c, joinCode: nextCode() };
        state.classrooms = state.classrooms.map((x) => (x.id === id ? changed : x));
        return json(route, 200, summary(changed));
      }
      case "DELETE /classrooms/{id}": {
        if (!state.classrooms.some((x) => x.id === id)) return json(route, 404, problem(404));
        state.classrooms = state.classrooms.filter((x) => x.id !== id);
        return json(route, 204);
      }
      case "GET /classrooms/{id}/progress": {
        const c = state.classrooms.find((x) => x.id === id);
        if (!c) return json(route, 404, problem(404));
        const days = new URL(req.url()).searchParams.get("days");
        const init = state.classProgress[id] ?? {};
        const result: S["ClassroomProgress"] = {
          classroom: summary(c),
          days: days === "7" ? 7 : days === "30" ? 30 : null,
          children: c.children.map((m) => ({ ...m, lastPlayedOn: init.lastPlayedOn?.[m.childId] ?? null })),
          chapters: init.chapters ?? [],
          missedExercises: init.missedExercises ?? [],
        };
        return json(route, 200, result);
      }
      case "GET /classrooms/{id}/children/{id}/progress": {
        const p = state.pupils[id + "/" + second];
        return p ? json(route, 200, p.progress) : json(route, 404, problem(404));
      }
      case "GET /classrooms/{id}/children/{id}/chapter-stats": {
        const p = state.pupils[id + "/" + second];
        if (!p) return json(route, 404, problem(404));
        const days = new URL(req.url()).searchParams.get("days");
        const result: S["ChapterStats"] = { days: days === "7" ? 7 : days === "30" ? 30 : null, chapters: p.stats ?? [] };
        return json(route, 200, result);
      }
      case "GET /classrooms/{id}/children/{id}/mistakes": {
        const p = state.pupils[id + "/" + second];
        if (!p) return json(route, 404, problem(404));
        const q = new URL(req.url()).searchParams;
        const before = q.get("before");
        const page: S["MistakePage"] = { mistakes: (p.mistakes ?? []).filter((m) => m.pack === q.get("pack") && (!before || m.at < before)) };
        return json(route, 200, page);
      }
      case "DELETE /classrooms/{id}/children/{id}": {
        const c = state.classrooms.find((x) => x.id === id);
        if (!c?.children.some((m) => m.childId === second)) return json(route, 404, problem(404));
        const children = c.children.filter((m) => m.childId !== second);
        state.classrooms = state.classrooms.map((x) => (x.id === id ? { ...c, children, childCount: children.length } : x));
        return json(route, 204);
      }
      case "POST /classrooms/{id}/post-codes": {
        if (!state.classrooms.some((x) => x.id === id)) return json(route, 404, problem(404));
        if (state.postCodesExhausted) return json(route, 429, problem(429));
        const code: S["PostCode"] = { code: "P3ST4CDE", expiresAt: new Date(Date.now() + 600000).toISOString() };
        return json(route, 201, code);
      }
      case "GET /classrooms/{id}/devices":
        return state.classrooms.some((x) => x.id === id) ? json(route, 200, state.posts[id] ?? []) : json(route, 404, problem(404));
      case "DELETE /classrooms/{id}/devices/{id}": {
        if (!(state.posts[id] ?? []).some((p) => p.deviceId === second)) return json(route, 404, problem(404));
        state.posts[id] = (state.posts[id] ?? []).filter((p) => p.deviceId !== second);
        return json(route, 204);
      }
      case "PUT /classrooms/{id}/children/{id}/pin": {
        const c = state.classrooms.find((x) => x.id === id);
        if (!c?.children.some((m) => m.childId === second)) return json(route, 404, problem(404));
        if (body.pin === "1234") return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "pin", message: "Ce code est trop facile à deviner (une suite)." }] }));
        const children = c.children.map((m) => (m.childId === second ? { ...m, hasPin: true, blocked: false } : m));
        state.classrooms = state.classrooms.map((x) => (x.id === id ? { ...c, children } : x));
        return json(route, 204);
      }
      case "POST /children/{id}/classrooms": {
        const c = state.children.find((x) => x.id === id) ?? state.progress[id]?.child;
        const code = String(body.joinCode).replace(/[ -]/, "").toUpperCase();
        const j = state.joinable.find((x) => x.code === code);
        if (!c || !j) return json(route, 404, problem(404));
        if (c.classrooms.some((x) => x.classroomId === j.id)) return json(route, 409, problem(409, "/problems/already-in-classroom"));
        if (j.names.includes(body.displayName)) return json(route, 409, problem(409, "/problems/display-name-taken"));
        if (j.preview.full) return json(route, 409, problem(409, "/problems/classroom-full"));
        if (c.classrooms.length >= 10) return json(route, 409, problem(409, "/problems/child-in-too-many-classrooms"));
        const joined: S["ChildClassroom"] = { classroomId: j.id, name: j.preview.name, subjects: j.preview.subjects, teacherHint: j.preview.teacherHint, displayName: body.displayName, joinedAt: "2026-12-14T10:00:00Z", blocked: false };
        j.names.push(body.displayName);
        setChild(id, { classrooms: [...c.classrooms, joined] });
        return json(route, 201, joined);
      }
      case "DELETE /children/{id}/classrooms/{id}": {
        const c = state.children.find((x) => x.id === id) ?? state.progress[id]?.child;
        if (!c?.classrooms.some((x) => x.classroomId === second)) return json(route, 404, problem(404));
        setChild(id, { classrooms: c.classrooms.filter((x) => x.classroomId !== second) });
        return json(route, 204);
      }
      case "PUT /children/{id}/pin": {
        if (body.pin === "1234") return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "pin", message: "Ce code est trop facile à deviner (une suite)." }] }));
        // un nouveau code débloque aussi l'enfant sur les postes de ses classes
        const unblocked = (c: S["Child"]): S["Child"] => ({ ...c, hasPin: true, classrooms: c.classrooms.map((r) => ({ ...r, blocked: false })) });
        state.children = state.children.map((c) => (c.id === id ? unblocked(c) : c));
        const p = state.progress[id];
        if (p) state.progress[id] = { ...p, child: unblocked(p.child) };
        return json(route, 204);
      }
      case "POST /children/{id}/login-card": {
        if (!state.children.find((c) => c.id === id)?.hasPin) return json(route, 409, problem(409, "/problems/pin-not-set"));
        const card: S["LoginCard"] = { secret: "Zx8_kP3-mQ7vT2nW9yB4cD6fH1jL5sR0", code: "B4WT9KHE", createdAt: "2026-12-09T10:00:00Z" };
        return json(route, 201, card);
      }
      case "DELETE /children/{id}/login-card": return json(route, 204);
      case "POST /children/{id}/pairing-codes": {
        const code: S["PairingCode"] = { code: "K7MP4QXR", expiresAt: new Date(Date.now() + 600000).toISOString() };
        return json(route, 201, code);
      }
      case "PATCH /devices/{id}": {
        for (const [childId, list] of Object.entries(state.devices)) {
          const d = list.find((x) => x.id === id);
          if (d) {
            const renamed = { ...d, label: body.label };
            state.devices[childId] = list.map((x) => (x.id === id ? renamed : x));
            return json(route, 200, renamed);
          }
        }
        return json(route, 404, problem(404));
      }
      case "GET /courses": return json(route, 200, [...state.courses].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)).map(courseOf));
      case "POST /courses": {
        if (state.courses.filter((c) => c.editable).length >= 100) return json(route, 409, problem(409, "/problems/too-many-courses"));
        const b = body as S["CourseCreate"];
        const wrong = b.recipients.classroomIds.some((id) => { const c = state.classrooms.find((x) => x.id === id); return !c || (c.subjects !== null && !c.subjects.includes(b.subject)); });
        if (wrong) return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "recipients.classroomIds", message: "Chaque classe doit avoir la matière du chapitre." }] }));
        const courseId = crypto.randomUUID();
        const now = new Date().toISOString();
        const created: S["CourseDetail"] = { id: courseId, path: `${b.level}/${b.subject}/perso-${courseId}`, level: b.level, subject: b.subject, title: b.content.meta.title, icon: b.content.meta.icon, version: 1, createdAt: now, updatedAt: now, authorHint: hint(state.adult.email), editable: true, ...recipientsOf(b.recipients), content: b.content };
        state.courses.push(created);
        return json(route, 201, created);
      }
      case "GET /courses/{id}": {
        const c = state.courses.find((x) => x.id === id);
        return c ? json(route, 200, c) : json(route, 404, problem(404));
      }
      case "PUT /courses/{id}": {
        const c = state.courses.find((x) => x.id === id);
        if (!c) return json(route, 404, problem(404));
        if (!c.editable) return json(route, 403, problem(403));
        const b = body as S["CourseUpdate"];
        if (b.baseVersion !== c.version) {
          const conflict: S["CourseConflict"] = { ...problem(409, "/problems/course-conflict"), current: c };
          return json(route, 409, conflict);
        }
        const updated: S["CourseDetail"] = { ...c, content: b.content, title: b.content.meta.title, icon: b.content.meta.icon, version: c.version + 1, updatedAt: new Date().toISOString() };
        state.courses = state.courses.map((x) => (x.id === id ? updated : x));
        return json(route, 200, updated);
      }
      case "DELETE /courses/{id}": {
        const c = state.courses.find((x) => x.id === id);
        if (!c) return json(route, 404, problem(404));
        if (!c.editable) return json(route, 403, problem(403));
        state.courses = state.courses.filter((x) => x.id !== id);
        return json(route, 204);
      }
      case "PUT /courses/{id}/recipients": {
        const c = state.courses.find((x) => x.id === id);
        if (!c) return json(route, 404, problem(404));
        if (!c.editable) return json(route, 403, problem(403));
        const updated: S["CourseDetail"] = { ...c, ...recipientsOf(body as S["CourseRecipients"]) };
        // un parent qui n'en est pas l'auteur et n'y laisse aucun de ses enfants ne le voit plus : 204
        const mine = new Set(state.children.map((x) => x.id));
        const author = c.authorHint === hint(state.adult.email);
        if (state.adult.role === "parent" && !author && !updated.children.some((x) => mine.has(x.childId))) {
          state.courses = state.courses.filter((x) => x.id !== id);
          return json(route, 204);
        }
        state.courses = state.courses.map((x) => (x.id === id ? updated : x));
        return json(route, 200, courseOf(updated));
      }
      case "DELETE /devices/{id}":
        for (const childId of Object.keys(state.devices)) state.devices[childId] = (state.devices[childId] ?? []).filter((x) => x.id !== id);
        return json(route, 204);
    }
    expect.soft(key, "appel non simulé").toBe("(aucun)");
    return json(route, 500, problem(500));
  });
  return state;
}
