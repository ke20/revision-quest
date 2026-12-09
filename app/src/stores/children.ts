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

  return { list, loaded, load, byId, create, update };
});
