// Le brouillon de chapitre ouvert (un seul à la fois, en mémoire) et les opérations des outils. Chaque opération
// travaille sur une copie du contenu, la vérifie avec les règles de l'import de /suivi, et ne la garde que si elle
// n'ajoute pas d'erreur de forme : les erreurs de manque de contenu (rules.ts, isMissing) restent permises jusqu'à
// `enregistrer`, qui n'accepte aucune erreur. Un nouvel exercice reçoit un UUID v4 du serveur ; un id existant ne
// change jamais.
import { randomUUID } from "node:crypto";
import { Api, ApiError, type CourseDetail } from "./api.ts";
import { check, hasFinalTest, isObject, LEVELS, newPath, normalize, rules, SUBJECTS, type Check, type Content, type Json } from "./rules.ts";

/** La réponse d'un outil : un texte court, en erreur quand l'action est refusée. */
export interface Reply {
  ok: boolean;
  text: string;
}

export interface Draft {
  /** L'id du chapitre dans l'API ; null tant qu'un nouveau chapitre n'est pas enregistré. */
  courseId: string | null;
  /** `<niveau>/<matiere>/perso-<id>` ; provisoire pour un nouveau chapitre (le serveur fixe le définitif). */
  path: string;
  level: string;
  subject: string;
  /** La version lue ou enregistrée, base de la prochaine mise à jour ; null pour un nouveau chapitre. */
  version: number | null;
  editable: boolean;
  content: Content;
  /** Des modifications ne sont pas encore enregistrées. */
  dirty: boolean;
}

/** Une opération impossible (monde ou exercice introuvable, champ interdit) : refusée, brouillon inchangé. */
class Refused extends Error {}

/** Le rappel ajouté à un refus qui vient des règles du contrôle final. */
const FINAL_TEST_TIP = "Rappel : dès 2 mondes, le dernier monde est le contrôle final (10 à 20 questions, sans hint). Un monde ordinaire se place avant lui (position), voir guide(\"controle-final\").";

/** Les conseils montrés au plus dans une réponse d'opération (valider les montre tous). */
const MAX_TIPS = 8;

type World = Json & { exercises: unknown[] };

const same = (a: unknown, b: unknown): boolean => a != null && b != null && String(a) === String(b);
const copy = <T>(v: T): T => structuredClone(v);
const list = (title: string, items: string[], max = Infinity): string[] => {
  if (!items.length) return [];
  const shown = items.slice(0, max).map((m) => "- " + m);
  if (items.length > max) shown.push(`- … et ${items.length - max} autres (valider les montre tous)`);
  return [title, ...shown];
};

export class Session {
  readonly api: Api;
  private readonly uuid: () => string;
  draft: Draft | null = null;
  /** Un enregistrement attend la réponse de l'API : le brouillon ne change pas d'ici là. */
  private saving = false;

  constructor(api: Api, uuid: () => string = randomUUID) {
    this.api = api;
    this.uuid = uuid;
  }

  /* ---------- l'état ---------- */

  /** Une ligne : le brouillon, ses mondes, exercices et documents, enregistré ou non. */
  private status(d: Draft): string {
    const worlds = d.content.worlds.filter(isObject);
    const exercises = worlds.reduce((n, w) => n + (Array.isArray(w.exercises) ? w.exercises.length : 0), 0);
    const docs = Array.isArray(d.content.documents) ? d.content.documents.length : 0;
    const title = isObject(d.content.meta) && typeof d.content.meta.title === "string" ? d.content.meta.title : "sans titre";
    const which = d.courseId ? `chapitre ${d.courseId}, version ${d.version}` : "nouveau chapitre, jamais enregistré";
    const parts = [`${worlds.length} monde${worlds.length > 1 ? "s" : ""}`, `${exercises} exercice${exercises > 1 ? "s" : ""}`];
    if (docs) parts.push(`${docs} document${docs > 1 ? "s" : ""}`);
    return `Brouillon « ${title} » (${which}) : ${parts.join(", ")} ; ${d.dirty ? "modifications non enregistrées" : "rien à enregistrer"}.`;
  }

  /** Le compte rendu d'un brouillon après une opération : l'état, ce qui manque, les erreurs, les conseils. */
  private report(d: Draft, c: Check, done: string): string {
    return [
      done,
      this.status(d),
      ...list("À compléter avant d'enregistrer :", c.missing),
      ...list("Erreurs à corriger avant d'enregistrer :", c.errors),
      ...list("Conseils :", c.warnings, MAX_TIPS),
    ].join("\n");
  }

  private open(): Draft {
    if (!this.draft) throw new Refused("Aucun brouillon ouvert : nouveau_chapitre pour en commencer un, ouvrir_chapitre pour modifier un chapitre existant.");
    return this.draft;
  }

  /** Pendant un enregistrement, rien ne change le brouillon : la réponse de l'API effacerait ces changements. */
  private notSaving(): void {
    if (this.saving) throw new Refused("Un enregistrement est déjà en cours : attendez sa réponse.");
  }

  /** Un nouveau brouillon remplace l'ancien seulement si celui-ci n'a rien à enregistrer. */
  private canReplace(): void {
    this.notSaving();
    if (this.draft?.dirty) throw new Refused(`${this.status(this.draft)}\nEnregistrez-le (enregistrer) ou oubliez-le (abandonner) avant d'en ouvrir un autre.`);
  }

  /** Une opération sur une copie du contenu : gardée si elle n'ajoute pas d'erreur de forme. */
  private apply(change: (content: Content) => string): Reply {
    return this.guard(() => {
      this.notSaving();
      const d = this.open();
      const before = check(d.content);
      const next = copy(d.content);
      const done = change(next);
      const after = check(next);
      if (after.errors.length && (!before.errors.length || after.errors.length > before.errors.length)) {
        return {
          ok: false,
          text: [
            "Refusé : le brouillon deviendrait invalide. Il reste tel qu'il était.",
            ...list("Erreurs :", after.errors),
            ...(after.errors.some((m) => m.includes("(boss)")) ? [FINAL_TEST_TIP] : []),
          ].join("\n"),
        };
      }
      d.content = next;
      // un chapitre en lecture seule ne s'enregistre pas : il n'a jamais de modification à enregistrer
      d.dirty = d.editable;
      return { ok: true, text: this.report(d, after, done) };
    });
  }

  /** Une action : Refused et ApiError deviennent une réponse en erreur. */
  private async guardAsync(action: () => Promise<Reply>): Promise<Reply> {
    try {
      return await action();
    } catch (e) {
      if (e instanceof Refused || e instanceof ApiError) return { ok: false, text: e.message };
      throw e;
    }
  }

  private guard(action: () => Reply): Reply {
    try {
      return action();
    } catch (e) {
      if (e instanceof Refused) return { ok: false, text: e.message };
      throw e;
    }
  }

  /* ---------- trouver un monde, un exercice, un document ---------- */

  private world(content: Content, id: unknown): World {
    const w = content.worlds.find((x) => isObject(x) && same(x.id, id));
    if (!isObject(w)) throw new Refused(`Monde ${JSON.stringify(id)} introuvable. Mondes : ${this.worldIds(content)}.`);
    if (!Array.isArray(w.exercises)) w.exercises = [];
    return w as World;
  }

  private worldIds(content: Content): string {
    return content.worlds.map((w) => (isObject(w) ? `${JSON.stringify(w.id)} « ${String(w.title)} »` : "?")).join(", ") || "aucun";
  }

  private exercise(content: Content, id: string): { world: World; index: number } {
    for (const w of content.worlds) {
      if (!isObject(w) || !Array.isArray(w.exercises)) continue;
      const index = w.exercises.findIndex((e) => isObject(e) && e.id === id);
      if (index >= 0) return { world: w as World, index };
    }
    throw new Refused(`Exercice ${JSON.stringify(id)} introuvable (voir_brouillon donne l'id de chaque exercice).`);
  }

  private documents(content: Content): unknown[] {
    if (!Array.isArray(content.documents)) content.documents = [];
    return content.documents;
  }

  private documentIndex(content: Content, id: unknown): number {
    const i = this.documents(content).findIndex((x) => isObject(x) && same(x.id, id));
    if (i < 0) throw new Refused(`Document ${JSON.stringify(id)} introuvable.`);
    return i;
  }

  /** Une place dans une liste : 0 = en premier, length = à la fin. */
  private static place(position: number | undefined, length: number, fallback: number): number {
    if (position === undefined) return fallback;
    if (!Number.isInteger(position) || position < 0 || position > length) throw new Refused(`position ${position} hors limites (0 à ${length}, 0 = en premier).`);
    return position;
  }

  /** Un nouvel exercice : un UUID v4 donné par le serveur, en premier. */
  private fresh(exercise: Json): Json {
    const { id: _id, ...rest } = exercise;
    return { id: this.uuid(), ...rest };
  }

  /** Les champs d'un objet fusionnés : un champ à null est retiré. */
  private static merge(target: Json, fields: Json): void {
    for (const [k, v] of Object.entries(fields)) {
      if (v === null) delete target[k];
      else target[k] = v;
    }
  }

  /* ---------- chapitres ---------- */

  async listCourses(): Promise<Reply> {
    return this.guardAsync(async () => {
      const courses = await this.api.listCourses();
      if (!courses.length) return { ok: true, text: "Aucun chapitre pour l'instant : nouveau_chapitre pour en écrire un." };
      const lines = courses.map((c) => `- ${c.id} · « ${c.title} » · ${c.path} · version ${c.version} · ${c.editable ? "modifiable" : "lecture seule"}`);
      return { ok: true, text: [`${courses.length} chapitre${courses.length > 1 ? "s" : ""} (du plus récent au plus ancien) :`, ...lines].join("\n") };
    });
  }

  async openCourse(id: string): Promise<Reply> {
    return this.guardAsync(async () => {
      this.canReplace();
      const course = await this.api.getCourse(id);
      const { content, addedIds, dropped, nulls } = normalize(course.content as unknown as Json, this.uuid);
      this.draft = { courseId: course.id, path: course.path, level: course.level, subject: course.subject, version: course.version, editable: course.editable, content, dirty: course.editable && (addedIds > 0 || dropped.length > 0 || nulls.length > 0) };
      const notes: string[] = [];
      if (!course.editable) notes.push("Lecture seule : ce compte ne peut pas modifier ce chapitre (enregistrer sera refusé).");
      if (addedIds) notes.push(`${addedIds} exercice${addedIds > 1 ? "s" : ""} sans id : id donné par le serveur.`);
      const c = check(content);
      return { ok: true, text: [`Chapitre ouvert (${course.path}).`, ...notes, this.report(this.draft, c, "").trim(), "", JSON.stringify(content)].join("\n") };
    });
  }

  newCourse(level: string, subject: string, meta: Json, lang?: string): Reply {
    return this.guard(() => {
      this.canReplace();
      if (!LEVELS.includes(level)) throw new Refused(`niveau ${JSON.stringify(level)} inconnu (${LEVELS.join(", ")}).`);
      if (!SUBJECTS.includes(subject)) throw new Refused(`matière ${JSON.stringify(subject)} inconnue (${SUBJECTS.join(", ")}).`);
      const content: Content = { format: rules.FORMAT, lang: lang ?? (subject === "anglais" ? "en" : subject === "espagnol" ? "es" : "fr"), meta: copy(meta), worlds: [] };
      const c = check(content);
      if (c.errors.length) return { ok: false, text: ["Refusé :", ...c.errors.map((m) => "- " + m)].join("\n") };
      this.draft = { courseId: null, path: newPath(level, subject, this.uuid), level, subject, version: null, editable: true, content, dirty: true };
      return { ok: true, text: this.report(this.draft, c, `Nouveau chapitre commencé (${this.draft.path}, chemin provisoire : le définitif est donné à l'enregistrement). Ajoutez les mondes avec ajouter_monde.`) };
    });
  }

  /* ---------- opérations sur le brouillon ---------- */

  editMeta(fields: Json | undefined, lang: string | undefined): Reply {
    return this.apply((content) => {
      if (!fields && lang === undefined) throw new Refused("Rien à changer : donnez champs (title, description, icon, color…) ou langue.");
      if (fields) {
        const meta = isObject(content.meta) ? content.meta : {};
        Session.merge(meta, fields);
        content.meta = meta;
      }
      if (lang !== undefined) content.lang = lang;
      return "Informations du chapitre modifiées.";
    });
  }

  addWorld(world: Json, position?: number): Reply {
    return this.apply((content) => {
      const w: Json = copy(world);
      if (w.id == null) {
        // le plus grand id numérique + 1, comme l'éditeur (nextWorldId) : jamais l'id d'un monde supprimé
        const used = new Set(content.worlds.map((x) => (isObject(x) ? String(x.id) : "")));
        let n = content.worlds.reduce((m: number, x) => (isObject(x) && typeof x.id === "number" && x.id > m ? x.id : m), 0) + 1;
        while (used.has(String(n))) n++;
        w.id = n;
      }
      const exercises = Array.isArray(w.exercises) ? w.exercises : [];
      w.exercises = exercises.map((e) => (isObject(e) ? this.fresh(e) : e));
      const beforeFinal = position === undefined && hasFinalTest(content);
      const at = Session.place(position, content.worlds.length, beforeFinal ? content.worlds.length - 1 : content.worlds.length);
      content.worlds.splice(at, 0, w);
      const ids = (w.exercises as unknown[]).filter(isObject).map((e) => String(e.id));
      return `Monde ${JSON.stringify(w.id)} ajouté en position ${at}${beforeFinal ? " (juste avant le contrôle final)" : ""}.` + (ids.length ? ` Ids des exercices, donnés par le serveur : ${ids.join(", ")}.` : "");
    });
  }

  editWorld(id: string | number, fields: Json): Reply {
    return this.apply((content) => {
      if ("exercises" in fields) throw new Refused("Les exercices ne se changent pas ici : ajouter_exercice, modifier_exercice, supprimer_exercice, deplacer_exercice.");
      if ("id" in fields && !same(fields.id, id)) throw new Refused("L'id d'un monde ne change jamais (la progression des élèves y est attachée).");
      Session.merge(this.world(content, id), fields);
      return `Monde ${JSON.stringify(id)} modifié.`;
    });
  }

  deleteWorld(id: string | number): Reply {
    return this.apply((content) => {
      const w = this.world(content, id);
      content.worlds.splice(content.worlds.indexOf(w), 1);
      return `Monde ${JSON.stringify(id)} supprimé, avec ses ${w.exercises.length} exercices.`;
    });
  }

  editLesson(world: string | number, lesson: Json): Reply {
    return this.apply((content) => {
      this.world(content, world).lesson = copy(lesson);
      return `Leçon du monde ${JSON.stringify(world)} remplacée.`;
    });
  }

  addExercise(world: string | number, exercise: Json, position?: number): Reply {
    return this.apply((content) => {
      const w = this.world(content, world);
      const e = this.fresh(copy(exercise));
      const at = Session.place(position, w.exercises.length, w.exercises.length);
      w.exercises.splice(at, 0, e);
      return `Exercice ajouté au monde ${JSON.stringify(world)} en position ${at}, id donné par le serveur : ${String(e.id)}.`;
    });
  }

  editExercise(id: string, exercise: Json): Reply {
    return this.apply((content) => {
      const { world, index } = this.exercise(content, id);
      const { id: _id, ...rest } = copy(exercise);
      world.exercises[index] = { id, ...rest };
      return `Exercice ${id} remplacé (même id).`;
    });
  }

  deleteExercise(id: string): Reply {
    return this.apply((content) => {
      const { world, index } = this.exercise(content, id);
      world.exercises.splice(index, 1);
      return `Exercice ${id} supprimé du monde ${JSON.stringify(world.id)}.`;
    });
  }

  moveExercise(id: string, world: string | number, position?: number): Reply {
    return this.apply((content) => {
      const from = this.exercise(content, id);
      const to = this.world(content, world);
      const [e] = from.world.exercises.splice(from.index, 1);
      const at = Session.place(position, to.exercises.length, to.exercises.length);
      to.exercises.splice(at, 0, e);
      return `Exercice ${id} déplacé dans le monde ${JSON.stringify(to.id)}, position ${at}.`;
    });
  }

  addDocument(document: Json, position?: number): Reply {
    return this.apply((content) => {
      const docs = this.documents(content);
      const d: Json = copy(document);
      if (d.id == null) {
        const used = new Set(docs.map((x) => (isObject(x) ? String(x.id) : "")));
        let n = docs.length + 1;
        while (used.has("texte-" + n)) n++;
        d.id = "texte-" + n;
      }
      const at = Session.place(position, docs.length, docs.length);
      docs.splice(at, 0, d);
      return `Document ${JSON.stringify(d.id)} ajouté : un exercice l'affiche avec "docId": ${JSON.stringify(d.id)}.`;
    });
  }

  editDocument(id: string | number, fields: Json): Reply {
    return this.apply((content) => {
      if ("id" in fields && !same(fields.id, id)) throw new Refused("L'id d'un document ne change pas (les exercices le citent dans docId).");
      const docs = this.documents(content);
      Session.merge(docs[this.documentIndex(content, id)] as Json, fields);
      return `Document ${JSON.stringify(id)} modifié.`;
    });
  }

  deleteDocument(id: string | number): Reply {
    return this.apply((content) => {
      this.documents(content).splice(this.documentIndex(content, id), 1);
      if (!content.documents?.length) delete content.documents;
      return `Document ${JSON.stringify(id)} supprimé.`;
    });
  }

  /** Tout le contenu remplacé. Un exercice sans id reprend celui qu'il avait dans le brouillon (même monde, même type,
      même consigne), sinon il en reçoit un nouveau. */
  replace(chapter: Json): Reply {
    return this.apply((content) => {
      const previous = new Map<string, string[]>();
      for (const w of content.worlds) {
        if (!isObject(w) || !Array.isArray(w.exercises)) continue;
        for (const e of w.exercises) {
          if (!isObject(e) || typeof e.id !== "string") continue;
          const key = JSON.stringify([String(w.id), e.type, e.prompt]);
          previous.set(key, [...(previous.get(key) ?? []), e.id]);
        }
      }
      const reuse = (world: unknown, e: Json): string | null => previous.get(JSON.stringify([String(world), e.type, e.prompt]))?.shift() ?? null;
      const n = normalize(copy(chapter), this.uuid, reuse);
      content.format = n.content.format;
      content.lang = n.content.lang;
      content.meta = n.content.meta;
      if (n.content.documents === undefined) delete content.documents;
      else content.documents = n.content.documents;
      content.worlds = n.content.worlds;
      const notes = ["Brouillon remplacé."];
      if (n.reusedIds) notes.push(`${n.reusedIds} exercice${n.reusedIds > 1 ? "s" : ""} sans id : id repris du brouillon (même monde, même type, même consigne).`);
      if (n.addedIds) notes.push(`${n.addedIds} exercice${n.addedIds > 1 ? "s" : ""} : nouvel id donné par le serveur${n.replacedIds ? ` (${n.replacedIds} avai${n.replacedIds > 1 ? "ent" : "t"} un id qui n'est pas un UUID v4)` : ""}.`);
      for (const k of n.dropped) notes.push(`Clé « ${k} » inconnue, retirée.`);
      for (const k of n.nulls) notes.push(`Clé « ${k} » vide (null), retirée.`);
      return notes.join(" ");
    });
  }

  /* ---------- voir, valider, enregistrer ---------- */

  validate(): Reply {
    return this.guard(() => {
      const d = this.open();
      const c = check(d.content);
      const ready = !c.errors.length && !c.missing.length;
      return { ok: true, text: [this.status(d), ready ? "Aucune erreur : le chapitre peut être enregistré." : "Le chapitre ne peut pas encore être enregistré.", ...list("À compléter :", c.missing), ...list("Erreurs :", c.errors), ...list("Conseils :", c.warnings)].join("\n") };
    });
  }

  show(world?: string | number): Reply {
    return this.guard(() => {
      const d = this.open();
      const data = world === undefined ? d.content : this.world(copy(d.content), world);
      return { ok: true, text: `${this.status(d)}\nChemin : ${d.path}${d.courseId ? "" : " (provisoire)"}\n${JSON.stringify(data)}` };
    });
  }

  async save(): Promise<Reply> {
    return this.guardAsync(async () => {
      this.notSaving();
      const d = this.open();
      if (!d.editable) throw new Refused("Ce chapitre est en lecture seule pour ce compte : il ne peut pas être enregistré.");
      const c = check(d.content);
      if (c.errors.length || c.missing.length) {
        return { ok: false, text: ["Pas enregistré : le chapitre a encore des erreurs.", ...list("À compléter :", c.missing), ...list("Erreurs :", c.errors)].join("\n") };
      }
      let saved: CourseDetail;
      this.saving = true;
      try {
        saved = d.courseId === null || d.version === null
          ? await this.api.createCourse(d.level, d.subject, d.content)
          : await this.api.updateCourse(d.courseId, d.version, d.content);
      } catch (e) {
        if (e instanceof ApiError && e.status === 409 && d.courseId !== null) {
          const now = e.problem?.current?.version;
          return { ok: false, text: [
            `Pas enregistré : le chapitre a été modifié ailleurs depuis son ouverture (version ${d.version} ouverte${now ? `, version ${now} maintenant` : ""}).`,
            "Le brouillon est gardé : voir_brouillon montre vos changements. Pour repartir de la version actuelle : abandonner, puis ouvrir_chapitre(" + JSON.stringify(d.courseId) + "), et refaire vos changements.",
          ].join("\n") };
        }
        throw e;
      } finally {
        this.saving = false;
      }
      const created = d.courseId === null;
      d.courseId = saved.id;
      d.path = saved.path;
      d.version = saved.version;
      d.content = saved.content ?? d.content;
      d.dirty = false;
      const link = this.api.courseLink(saved.id);
      return { ok: true, text: [
        `${created ? "Chapitre créé" : "Chapitre enregistré"} : « ${saved.title} », version ${saved.version} (${saved.path}).`,
        `Pour le donner à un enfant ou à une classe, l'adulte ouvre : ${link}`,
        ...list("Conseils :", c.warnings, MAX_TIPS),
      ].join("\n") };
    });
  }

  forget(): Reply {
    return this.guard(() => {
      this.notSaving();
      if (!this.draft) return { ok: true, text: "Aucun brouillon ouvert." };
      const was = this.status(this.draft);
      this.draft = null;
      return { ok: true, text: `Brouillon oublié. ${was}` };
    });
  }
}
