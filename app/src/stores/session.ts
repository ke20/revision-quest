// La session de l'adulte : son compte (GET /api/me), la demande d'un lien de connexion, la confidentialité, la sortie.
import { defineStore } from "pinia";
import { ref } from "vue";
import { api, apiError, call, type AccountDeletion, type Adult, type ApiError } from "../api/client";
import { useChildren } from "./children";

export const useSession = defineStore("session", () => {
  /** null : pas connecté (ou pas encore demandé). */
  const adult = ref<Adult | null>(null);
  const loaded = ref(false);

  /** Le compte, une fois par page ; false si la session manque ou si le serveur ne répond pas. Après une panne (réseau,
      5xx), la navigation suivante redemande. */
  async function load(force = false): Promise<boolean> {
    if (loaded.value && !force) return adult.value !== null;
    const { data, response } = await call(api.GET("/me"));
    adult.value = response?.ok && data ? data : null;
    loaded.value = response?.ok === true || response?.status === 401;
    return adult.value !== null;
  }

  /** Envoie un lien de connexion (le serveur répond pareil pour une adresse inconnue). */
  async function requestLink(email: string): Promise<ApiError | null> {
    const { response, error } = await call(api.POST("/auth/link", { body: { email } }));
    return apiError(response, error);
  }

  async function acceptPrivacy(): Promise<ApiError | null> {
    const { data, response, error } = await call(api.PATCH("/me", { body: { privacyAccepted: true } }));
    if (response?.ok && data) adult.value = data;
    return apiError(response, error);
  }

  /** Ferme la session ; si le serveur ne l'a pas fermée (réseau, 5xx), elle reste affichée et l'erreur est rendue. */
  async function logout(): Promise<ApiError | null> {
    const { response, error } = await call(api.POST("/auth/logout"));
    const e = apiError(response, error);
    if (e && e.status !== 401) return e;
    forget();
    return null;
  }

  /** Supprime le compte et la session : les enfants dont l'adulte était le seul parent partent avec. */
  async function deleteAccount(): Promise<{ result: AccountDeletion | null; error: ApiError | null }> {
    const { data, response, error } = await call(api.DELETE("/me"));
    const e = apiError(response, error);
    if (e || !data) return { result: null, error: e };
    forget();
    return { result: data, error: null };
  }

  /** Fin de session : déconnexion, compte supprimé, ou session expirée (401 sur un autre appel). */
  function forget(): void {
    adult.value = null;
    loaded.value = true;
    useChildren().clear();
  }

  return { adult, loaded, load, requestLink, acceptPrivacy, logout, deleteAccount, forget };
});
