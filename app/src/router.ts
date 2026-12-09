// Les pages de l'espace adulte, sous /suivi. Sans session : la connexion ; politique de confidentialité pas encore
// acceptée : elle d'abord (le serveur refuse sinon toute action sur les enfants).
import { createRouter, createWebHistory } from "vue-router";
import { useSession } from "./stores/session";
import ChildFormView from "./views/ChildFormView.vue";
import ChildrenView from "./views/ChildrenView.vue";
import ChildView from "./views/ChildView.vue";
import LoginView from "./views/LoginView.vue";
import PrivacyView from "./views/PrivacyView.vue";

export const router = createRouter({
  history: createWebHistory("/suivi/"),
  routes: [
    { path: "/", name: "children", component: ChildrenView, meta: { title: "Mes enfants" } },
    { path: "/connexion", name: "login", component: LoginView, meta: { public: true, title: "Connexion" } },
    { path: "/confidentialite", name: "privacy", component: PrivacyView, meta: { title: "Confidentialité" } },
    { path: "/enfants/nouveau", name: "child-new", component: ChildFormView, meta: { title: "Nouveau profil" } },
    { path: "/enfants/:id", name: "child", component: ChildView, props: true, meta: { title: "Suivi" } },
    { path: "/enfants/:id/modifier", name: "child-edit", component: ChildFormView, props: true, meta: { title: "Modifier le profil" } },
    { path: "/:rest(.*)*", redirect: "/" },
  ],
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach(async (to) => {
  const session = useSession();
  const signedIn = await session.load();
  if (to.meta.public) return signedIn && to.name === "login" ? { name: "children" } : true;
  if (!signedIn) return { name: "login" };
  if (!session.adult?.privacyAcceptedAt && to.name !== "privacy") return { name: "privacy" };
  return true;
});

router.afterEach((to) => {
  document.title = (typeof to.meta.title === "string" ? to.meta.title + " — " : "") + "Révision Quest, espace parents";
});
