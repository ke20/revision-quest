// L'API simulée des tests de bout en bout : un petit état en mémoire, des réponses typées par le contrat (une réponse
// qui s'en écarte ne compile pas : vue-tsc vérifie aussi les tests). Un appel non prévu fait échouer le test.
import { expect, type Page, type Route } from "@playwright/test";
import type { components } from "../../src/api/schema";

type S = components["schemas"];

export const ADULT: S["Adult"] = { id: "6f1c2d3e-4b5a-4c6d-8e7f-9a0b1c2d3e4f", email: "parent@example.org", createdAt: "2026-12-01T09:00:00Z", privacyAcceptedAt: "2026-12-01T09:01:00Z" };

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
  requests: { method: string; path: string; query: string; body: unknown }[];
}

const json = (route: Route, status: number, body?: unknown) =>
  route.fulfill({ status, contentType: status >= 400 ? "application/problem+json" : "application/json", body: body === undefined ? "" : JSON.stringify(body) });
const problem = (status: number, type = "about:blank", extra: object = {}) => ({ type, title: "Erreur", status, ...extra });

/** L'adresse masquée, comme le serveur (Email::hint()). */
const hint = (email: string): string => email.slice(0, 1) + "•••" + email.slice(email.lastIndexOf("@"));

/** Un autre parent, pour un enfant suivi à deux. */
export const OTHER: S["Guardian"] = { adultId: "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d", emailHint: "a•••@example.org", since: "2026-12-02T09:00:00Z" };

/** Simule l'API pour cette page ; rend l'état, que le test lit et modifie. */
export async function mockApi(page: Page, init: Partial<ApiState> = {}): Promise<ApiState> {
  const state: ApiState = { adult: ADULT, children: [], progress: {}, older: {}, stats: {}, activity: {}, devices: {}, invitations: {}, received: [], requests: [], ...init };
  /** Change un enfant dans la liste et dans son suivi. */
  const setChild = (id: string, change: Partial<S["Child"]>) => {
    state.children = state.children.map((c) => (c.id === id ? { ...c, ...change } : c));
    const p = state.progress[id];
    if (p) state.progress[id] = { ...p, child: { ...p.child, ...change } };
  };
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname.slice("/api".length);
    const body = req.postData() ? JSON.parse(req.postData() as string) : undefined;
    state.requests.push({ method: req.method(), path, query: new URL(req.url()).search, body });
    const key = req.method() + " " + path.replace(/[0-9a-f-]{36}/g, "{id}");
    const id = path.match(/[0-9a-f-]{36}/)?.[0] ?? "";

    if (key === "POST /auth/link") return json(route, 202);
    if (!state.adult) return json(route, 401, problem(401));
    switch (key) {
      case "GET /me": return json(route, 200, state.adult);
      case "PATCH /me": state.adult = { ...state.adult, privacyAcceptedAt: "2026-12-09T08:00:00Z" }; return json(route, 200, state.adult);
      case "POST /auth/logout": state.adult = null; return json(route, 204);
      case "GET /children": return json(route, 200, state.children);
      case "POST /children": {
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
        const data: S["Export"] = { exportedAt: "2026-12-09T10:00:00Z", adult: state.adult, children: [], classrooms: [] };
        return route.fulfill({ status: 200, contentType: "application/json", headers: { "Content-Disposition": 'attachment; filename="revision-quest-export.json"' }, body: JSON.stringify(data) });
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
      case "PUT /children/{id}/pin": {
        if (body.pin === "1234") return json(route, 400, problem(400, "/problems/validation", { violations: [{ field: "pin", message: "Ce code est trop facile à deviner (une suite)." }] }));
        state.children = state.children.map((c) => (c.id === id ? { ...c, hasPin: true } : c));
        const p = state.progress[id];
        if (p) state.progress[id] = { ...p, child: { ...p.child, hasPin: true } };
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
      case "DELETE /devices/{id}":
        for (const childId of Object.keys(state.devices)) state.devices[childId] = (state.devices[childId] ?? []).filter((x) => x.id !== id);
        return json(route, 204);
    }
    expect.soft(key, "appel non simulé").toBe("(aucun)");
    return json(route, 500, problem(500));
  });
  return state;
}
