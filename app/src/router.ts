// Les pages de l'espace adulte, sous /suivi. Sans session : la connexion ; politique de confidentialité pas encore
// acceptée : elle d'abord (le serveur refuse sinon toute action) ; puis le choix du rôle. Les pages des enfants sont au
// parent, celles des classes à l'enseignant, celles des chapitres aux deux : un autre compte retourne à son accueil.
import { createRouter, createWebHistory } from "vue-router";
import { homeRoute, pageAllowed, type Role } from "./roles";
import { useSession } from "./stores/session";
import AccountView from "./views/AccountView.vue";
import AssistantView from "./views/AssistantView.vue";
import CardView from "./views/CardView.vue";
import ChildReportView from "./views/ChildReportView.vue";
import ChildFormView from "./views/ChildFormView.vue";
import ChildrenView from "./views/ChildrenView.vue";
import ClassroomsView from "./views/ClassroomsView.vue";
import ClassroomView from "./views/ClassroomView.vue";
import CourseImportView from "./views/CourseImportView.vue";
import CoursesView from "./views/CoursesView.vue";
import CourseView from "./views/CourseView.vue";
import ChildView from "./views/ChildView.vue";
import GradesView from "./views/GradesView.vue";
import LoginView from "./views/LoginView.vue";
import PinView from "./views/PinView.vue";
import PrivacyView from "./views/PrivacyView.vue";
import PupilPinView from "./views/PupilPinView.vue";
import PupilView from "./views/PupilView.vue";
import RoleView from "./views/RoleView.vue";

declare module "vue-router" {
  interface RouteMeta {
    title?: string;
    /** Page sans session (connexion). */
    public?: boolean;
    /** Page réservée à ce rôle. */
    role?: Role;
  }
}

export const router = createRouter({
  history: createWebHistory("/suivi/"),
  routes: [
    { path: "/", name: "children", component: ChildrenView, meta: { title: "Mes enfants", role: "parent" } },
    { path: "/connexion", name: "login", component: LoginView, meta: { public: true, title: "Connexion" } },
    { path: "/confidentialite", name: "privacy", component: PrivacyView, meta: { title: "Confidentialité" } },
    { path: "/role", name: "role", component: RoleView, meta: { title: "Votre rôle" } },
    { path: "/enfants/nouveau", name: "child-new", component: ChildFormView, meta: { title: "Nouveau profil", role: "parent" } },
    { path: "/enfants/:id", name: "child", component: ChildView, props: true, meta: { title: "Suivi", role: "parent" } },
    { path: "/enfants/:id/modifier", name: "child-edit", component: ChildFormView, props: true, meta: { title: "Modifier le profil", role: "parent" } },
    { path: "/enfants/:id/a-travailler", name: "child-work", component: ChildReportView, props: (r) => ({ id: r.params.id, view: "travailler" }), meta: { title: "À travailler", role: "parent" } },
    { path: "/enfants/:id/reussites", name: "child-wins", component: ChildReportView, props: (r) => ({ id: r.params.id, view: "reussites" }), meta: { title: "Réussites", role: "parent" } },
    { path: "/enfants/:id/notes", name: "child-grades", component: GradesView, props: true, meta: { title: "Notes", role: "parent" } },
    { path: "/enfants/:id/code", name: "child-pin", component: PinView, props: true, meta: { title: "Code de l'enfant", role: "parent" } },
    { path: "/enfants/:id/carte", name: "child-card", component: CardView, props: true, meta: { title: "Carte de connexion", role: "parent" } },
    { path: "/classes", name: "classrooms", component: ClassroomsView, meta: { title: "Mes classes", role: "teacher" } },
    { path: "/classes/:id", name: "classroom", component: ClassroomView, props: true, meta: { title: "Classe", role: "teacher" } },
    { path: "/classes/:id/eleves/:childId", name: "pupil", component: PupilView, props: true, meta: { title: "Élève", role: "teacher" } },
    { path: "/classes/:id/eleves/:childId/code", name: "pupil-pin", component: PupilPinView, props: true, meta: { title: "Code de l'élève", role: "teacher" } },
    { path: "/classes/:id/eleves/:childId/a-travailler", name: "pupil-work", component: ChildReportView, props: (r) => ({ id: r.params.childId, classroomId: r.params.id, view: "travailler" }), meta: { title: "À travailler", role: "teacher" } },
    { path: "/classes/:id/eleves/:childId/reussites", name: "pupil-wins", component: ChildReportView, props: (r) => ({ id: r.params.childId, classroomId: r.params.id, view: "reussites" }), meta: { title: "Réussites", role: "teacher" } },
    { path: "/chapitres", name: "courses", component: CoursesView, meta: { title: "Mes chapitres" } },
    { path: "/chapitres/importer", name: "course-import", component: CourseImportView, meta: { title: "Importer un chapitre" } },
    { path: "/chapitres/:id", name: "course", component: CourseView, props: true, meta: { title: "Chapitre" } },
    { path: "/compte", name: "account", component: AccountView, meta: { title: "Mon compte" } },
    { path: "/compte/assistant", name: "assistant", component: AssistantView, meta: { title: "Assistant IA" } },
    { path: "/:rest(.*)*", redirect: "/" },
  ],
  scrollBehavior: (to) => (to.hash ? { el: to.hash } : { top: 0 }),
});

router.beforeEach(async (to) => {
  const session = useSession();
  const signedIn = await session.load();
  if (to.meta.public) return signedIn && to.name === "login" ? { name: homeRoute(session.adult?.role ?? null) } : true;
  if (!signedIn || !session.adult) return { name: "login" };
  if (!session.adult.privacyAcceptedAt) return to.name === "privacy" ? true : { name: "privacy" };
  const role = session.adult.role;
  // sans rôle : le choisir ; « Mon compte » reste ouvert (export, suppression)
  if (role === null) return to.name === "role" || to.name === "account" || to.name === "privacy" ? true : { name: "role" };
  return pageAllowed(to.meta.role, role) ? true : { name: homeRoute(role) };
});

router.afterEach((to) => {
  document.title = (to.meta.title ? to.meta.title + " — " : "") + "Révision Quest";
});
