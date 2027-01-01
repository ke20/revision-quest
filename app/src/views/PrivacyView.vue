<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { errorMessage } from "../api/client";
import { homeRoute } from "../roles";
import { sessionExpired } from "../session-expired";
import { useSession } from "../stores/session";

const session = useSession();
const router = useRouter();
const error = ref("");
const busy = ref(false);

async function accept(): Promise<void> {
  busy.value = true;
  const e = await session.acceptPrivacy();
  busy.value = false;
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  await router.push({ name: homeRoute(session.adult?.role ?? null) });
}
</script>

<template>
  <section class="card narrow">
    <h1>Avant de commencer</h1>
    <p>Révision Quest garde le moins de données possible. Voici ce que le serveur conserve, et pourquoi.</p>
    <ul class="facts">
      <li><b>Votre compte</b> : votre adresse e-mail, pour vous envoyer les liens de connexion. Pas de mot de passe. Si vous cochez « Rester connecté 30 jours », un cookie garde la connexion sur cet appareil ; le serveur n'en garde qu'une empreinte, effacée à la déconnexion, après 30 jours sans visite ou avec le compte.</li>
      <li><b>Chaque enfant</b> : un pseudo (plutôt qu'un prénom, jamais le nom de famille), son niveau et un avatar du jeu. Son code et sa carte de connexion sont gardés sous forme d'empreinte, jamais en clair.</li>
      <li>
        <b>Sa progression</b>, dès qu'un appareil est relié, pour que vous suiviez ses révisions :
        <ul>
          <li>ce que le jeu garde déjà : étoiles, XP, badges, mondes terminés et réglages ;</li>
          <li>ses erreurs : pour chaque exercice raté, la première réponse donnée ;</li>
          <li>ses parties : la durée, et le nombre d'exercices faits et réussis du premier coup.</li>
        </ul>
        Elle est gardée tant que le profil de l'enfant existe, pour que vous voyiez tout son parcours.
      </li>
      <li><b>Les appareils reliés</b> : le nom que vous leur donnez, s'ils sont partagés, et la date de leur dernier envoi. Un enfant qui ne revient pas pendant 30 jours sur un ordinateur partagé en est retiré (sauf s'il y est relié par sa classe) ; un appareil qui n'a plus d'enfant est supprimé.</li>
      <li><b>Les invitations</b> d'un autre parent : l'adresse invitée, 7 jours au plus. Les parents d'un enfant ne voient de leurs adresses que la première lettre et le domaine.</li>
      <li><b>Les classes</b> : pour un enseignant, son adresse, le nom de ses classes, leurs matières, leur code et les postes préparés à l'école. Pour un enfant rattaché à une classe, le nom choisi par le parent pour la classe (prénom et initiale, par exemple Léo B.), vu par l'enseignant et sur les postes de la classe. L'enseignant voit, dans les matières de sa classe et depuis le rattachement, la progression de l'enfant, ses erreurs et ses réponses (étoiles déjà obtenues comprises). Il perd tout accès quand l'enfant quitte la classe. Il peut choisir un nouveau code avec l'élève ; ses parents sont alors prévenus par e-mail. Avec ce code, sur un ordinateur préparé pour sa classe, il peut ouvrir toute la partie de l'enfant, comme l'enfant lui-même.</li>
      <li><b>Les notes</b>, si vous les saisissez (facultatif, à partir de la 6e) : pour chaque devoir, la matière, le jour, la note, le barème, le coefficient, la moyenne de la classe et l'intitulé ; les moyennes recopiées du bulletin ; les dates des trimestres ou semestres. Seuls les parents de l'enfant les voient, et l'enfant lui-même dans le jeu sur un appareil familial relié. Jamais l'enseignant, ni un ordinateur de l'école. Elles sont dans l'export de votre compte et sont supprimées avec le profil de l'enfant. Si le niveau de l'enfant repasse avant la 6e, les notes et les moyennes du bulletin déjà saisies restent visibles pour vous et vous pouvez les supprimer.</li>
      <li><b>Les chapitres</b> que vous écrivez ou importez : leur contenu, leurs destinataires (enfants ou classes) et la date de leurs modifications. Un chapitre de parent est vu, et peut être modifié, par les autres parents des enfants à qui il est donné ; un chapitre d'enseignant est vu par les familles des élèves de la classe à qui il est donné, ou des élèves à qui il est donné tant qu'ils sont dans une de ses classes. Votre adresse n'y apparaît que masquée (première lettre et domaine). Les chapitres que vous avez écrits sont dans l'export de votre compte. Si vous ne suivez plus un enfant, vos chapitres ne lui sont plus donnés. À la suppression de votre compte, un chapitre que vous avez donné à un enfant qui a un autre parent reste à ce parent, sans auteur ; vos autres chapitres sont supprimés.</li>
      <li><b>Les jetons d'assistant IA</b>, si vous en créez : le nom que vous leur donnez, leurs dates de création, d'expiration (90 jours) et de dernier usage (à l'heure près). Le jeton n'est gardé que sous forme d'empreinte, jamais en clair ; il est supprimé quand vous le révoquez, à son expiration ou avec votre compte, et figure dans l'export de votre compte. Il permet à l'assistant IA que vous choisissez de lire, créer et modifier les chapitres que vous voyez : leur contenu part donc chez le fournisseur de cet assistant, sous votre responsabilité. Votre assistant envoie le jeton à chaque requête. Le contenu des chapitres passe par le serveur de l'assistant de Révision Quest, qui le garde en mémoire le temps de la session (2 heures sans usage au plus) et ne l'écrit nulle part ailleurs que dans vos chapitres, sur le serveur de Révision Quest. Le jeton ne donne aucun accès à vos enfants ni à vos classes.</li>
      <li><b>Pas de publicité, pas de revente, pas de suivi</b> en dehors du jeu. Serveur en Europe.</li>
      <li>Vous pouvez <b>tout télécharger ou tout supprimer</b> à tout moment. Un compte sans connexion pendant 2 ans est supprimé, après deux e-mails d'avertissement (30 jours, puis 7 jours avant) : une connexion suffit à le garder.</li>
    </ul>
    <p v-if="error" class="field-error" role="alert">{{ error }}</p>
    <button type="button" class="btn" :disabled="busy" @click="accept">J'accepte et je continue</button>
  </section>
</template>
