// Les classes de l'adulte connecté, dont il est l'enseignant (GET/POST /api/classrooms) : la liste reste à jour quand
// une classe change sur sa page (nom, code, élèves, suppression).
import { defineStore } from "pinia";
import { ref } from "vue";
import { api, apiError, call, type ApiError, type Classroom, type Schemas } from "../api/client";

export const useClassrooms = defineStore("classrooms", () => {
  const list = ref<Classroom[]>([]);
  const loaded = ref(false);

  async function load(): Promise<ApiError | null> {
    const { data, response, error } = await call(api.GET("/classrooms"));
    if (response?.ok && data) { list.value = data; loaded.value = true; }
    return apiError(response, error);
  }

  async function create(body: Schemas["ClassroomCreate"]): Promise<{ classroom: Classroom | null; error: ApiError | null }> {
    const { data, response, error } = await call(api.POST("/classrooms", { body }));
    if (response?.ok && data) { list.value = [...list.value, data]; return { classroom: data, error: null }; }
    return { classroom: null, error: apiError(response, error) };
  }

  /** Une classe changée ailleurs (sa page) : la liste prend sa nouvelle version. */
  function put(classroom: Classroom): void {
    list.value = list.value.map((c) => (c.id === classroom.id ? classroom : c));
  }

  function drop(id: string): void {
    list.value = list.value.filter((c) => c.id !== id);
  }

  /** Oublie les classes (fin de session). */
  function clear(): void {
    list.value = [];
    loaded.value = false;
  }

  return { list, loaded, load, create, put, drop, clear };
});
