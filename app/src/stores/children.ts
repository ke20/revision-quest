// Les enfants de l'adulte connecté (GET/POST/PATCH /api/children).
import { defineStore } from "pinia";
import { ref } from "vue";
import { api, apiError, call, type ApiError, type Child, type ChildCreate, type ChildUpdate, type PendingDeletion } from "../api/client";
import { pinKindForLevel } from "../codes";

/** Le plafond du serveur (Child::MAX_PER_GUARDIAN, 409 au-delà). */
export const MAX_CHILDREN = 20;

/** Le plafond du serveur (Child::MAX_GUARDIANS, 409 au-delà), invitations en attente comprises. */
export const MAX_GUARDIANS = 4;

export const useChildren = defineStore("children", () => {
  const list = ref<Child[]>([]);
  const loaded = ref(false);

  async function load(): Promise<ApiError | null> {
    const { data, response, error } = await call(api.GET("/children"));
    if (response?.ok && data) { list.value = data; loaded.value = true; }
    return apiError(response, error);
  }

  function byId(id: string): Child | undefined {
    return list.value.find((c) => c.id === id);
  }

  /** Un enfant, après avoir chargé la liste si besoin. */
  async function get(id: string): Promise<{ child: Child | null; error: ApiError | null }> {
    if (!loaded.value) {
      const e = await load();
      if (e) return { child: null, error: e };
    }
    return { child: byId(id) ?? null, error: null };
  }

  /** Accepte une invitation reçue : l'enfant rejoint la liste. */
  async function accept(invitationId: string): Promise<{ child: Child | null; error: ApiError | null }> {
    const { data, response, error } = await call(api.POST("/invitations/{invitationId}/accept", { params: { path: { invitationId } } }));
    if (response?.ok && data) { list.value = [...list.value.filter((c) => c.id !== data.id), data]; return { child: data, error: null }; }
    return { child: null, error: apiError(response, error) };
  }

  async function create(body: ChildCreate): Promise<{ child: Child | null; error: ApiError | null }> {
    const { data, response, error } = await call(api.POST("/children", { body }));
    if (response?.ok && data) { list.value = [...list.value, data]; return { child: data, error: null }; }
    return { child: null, error: apiError(response, error) };
  }

  async function update(id: string, body: ChildUpdate): Promise<{ child: Child | null; error: ApiError | null }> {
    const { data, response, error } = await call(api.PATCH("/children/{childId}", { params: { path: { childId: id } }, body }));
    if (response?.ok && data) { list.value = list.value.map((c) => (c.id === id ? data : c)); return { child: data, error: null }; }
    return { child: null, error: apiError(response, error) };
  }

  /** Le code de l'enfant, choisi avec lui (PUT, 204) : il remplace l'ancien, prend le type de son niveau et débloque
      l'enfant dans ses classes. */
  async function setPin(id: string, pin: string): Promise<ApiError | null> {
    const { response, error } = await call(api.PUT("/children/{childId}/pin", { params: { path: { childId: id } }, body: { pin } }));
    const e = apiError(response, error);
    if (!e) list.value = list.value.map((c) => (c.id === id ? { ...c, hasPin: true, pinKind: pinKindForLevel(c.level), classrooms: c.classrooms.map((r) => ({ ...r, blocked: false })) } : c));
    return e;
  }

  /** Supprime le profil : tout de suite si l'adulte en est le seul parent (204), sinon une demande que les autres
      parents peuvent refuser pendant 14 jours (202). */
  async function remove(id: string): Promise<{ pending: PendingDeletion | null; error: ApiError | null }> {
    const { data, response, error } = await call(api.DELETE("/children/{childId}", { params: { path: { childId: id } } }));
    const e = apiError(response, error);
    if (e) return { pending: null, error: e };
    if (response?.status === 202 && data) {
      list.value = list.value.map((c) => (c.id === id ? { ...c, pendingDeletion: data } : c));
      return { pending: data, error: null };
    }
    list.value = list.value.filter((c) => c.id !== id);
    return { pending: null, error: null };
  }

  /** S'oppose à la suppression demandée (ou annule la sienne). */
  async function cancelDeletion(id: string): Promise<ApiError | null> {
    const { response, error } = await call(api.POST("/children/{childId}/deletion/cancel", { params: { path: { childId: id } } }));
    const e = apiError(response, error);
    if (!e) list.value = list.value.map((c) => (c.id === id ? { ...c, pendingDeletion: null } : c));
    return e;
  }

  /** Ne plus suivre cet enfant (409 si l'adulte en est le seul parent). */
  async function leave(id: string): Promise<ApiError | null> {
    const { response, error } = await call(api.DELETE("/children/{childId}/guardians/me", { params: { path: { childId: id } } }));
    const e = apiError(response, error);
    if (!e) list.value = list.value.filter((c) => c.id !== id);
    return e;
  }

  /** Oublie les enfants (fin de session : un autre adulte peut se connecter ensuite). */
  function clear(): void {
    list.value = [];
    loaded.value = false;
  }

  return { list, loaded, load, byId, get, accept, create, update, setPin, remove, cancelDeletion, leave, clear };
});
