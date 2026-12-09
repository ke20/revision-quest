// Les enfants de l'adulte connecté (GET/POST/PATCH /api/children).
import { defineStore } from "pinia";
import { ref } from "vue";
import { api, apiError, call, type ApiError, type Child, type ChildCreate, type ChildUpdate } from "../api/client";

/** Le plafond du serveur (Child::MAX_PER_GUARDIAN, 409 au-delà). */
export const MAX_CHILDREN = 20;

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

  /** Le code de l'enfant, choisi avec lui (PUT, 204) : il remplace l'ancien. */
  async function setPin(id: string, pin: string): Promise<ApiError | null> {
    const { response, error } = await call(api.PUT("/children/{childId}/pin", { params: { path: { childId: id } }, body: { pin } }));
    const e = apiError(response, error);
    if (!e) list.value = list.value.map((c) => (c.id === id ? { ...c, hasPin: true } : c));
    return e;
  }

  return { list, loaded, load, byId, get, create, update, setPin };
});
