// Une réponse 401 au milieu d'une page : la session a expiré, retour à la connexion.
import type { ApiError } from "./api/client";
import { router } from "./router";
import { useSession } from "./stores/session";

/** true si l'erreur était une session expirée (la page de connexion s'ouvre). */
export function sessionExpired(e: ApiError | null): boolean {
  if (e?.status !== 401) return false;
  useSession().forget();
  void router.push({ name: "login" });
  return true;
}
