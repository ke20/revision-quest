// Le parcours d'un parent contre la vraie API : lien de connexion reçu par e-mail (Mailpit), confidentialité, profil
// d'un enfant, suivi vide, code et carte de l'enfant, appareil relié avec la carte, déconnexion, profil supprimé, export
// des données, puis le compte supprimé par l'écran « Mon compte ».
import { readFileSync } from "node:fs";
import { expect, request, test, type Page } from "@playwright/test";

const MAILPIT = "https://mail.revision-quest.localhost";

/** Le JSON d'une adresse de Mailpit, ou null si la page ne s'ouvre pas (net::ERR_NETWORK_CHANGED : Chrome voit le
    réseau changer quand Docker démarre un conteneur ; la lecture se refait au tour suivant). */
async function readJson<T>(mail: Page, url: string): Promise<T | null> {
  try {
    await mail.goto(url);
  } catch {
    return null;
  }
  return JSON.parse((await mail.locator("body").textContent()) ?? "{}") as T;
}

/** Le lien de connexion du dernier e-mail reçu par cette adresse, autre que `except` (Mailpit, lu par le navigateur :
    *.localhost). */
async function loginLink(page: Page, email: string, except = ""): Promise<string> {
  const mail = await page.context().newPage();
  try {
    for (let i = 0; i < 40; i++) {
      const found = await readJson<{ messages?: { ID: string }[] }>(
        mail,
        MAILPIT + "/api/v1/search?query=" + encodeURIComponent("to:" + email),
      );
      const id = found?.messages?.[0]?.ID;
      if (id) {
        const message = await readJson<{ Text?: string }>(mail, MAILPIT + "/api/v1/message/" + id);
        const link = message?.Text?.match(/https:\/\/app\.revision-quest\.localhost\/api\/auth\/check\?\S+/)?.[0];
        if (link && link !== except) return link;
      }
      await mail.waitForTimeout(250);
    }
    throw new Error("pas d'e-mail de connexion pour " + email);
  } finally {
    await mail.close();
  }
}

test("a parent signs in by e-mail, accepts the privacy policy, creates a child and sees its progress", async ({ page }) => {
  const email = `parcours-${Date.now()}@example.org`;
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
  await page.getByLabel("Adresse e-mail").fill(email);
  // l'envoi se refait si le réseau a changé (voir readJson) : le formulaire est alors toujours là ; 3 envois au plus,
  // la limite du serveur par adresse
  const submit = page.getByRole("button", { name: "Recevoir un lien" });
  await expect(async () => {
    if (await submit.isVisible()) await submit.click();
    await expect(page.getByRole("status")).toContainText(email, { timeout: 5000 });
  }).toPass({ timeout: 15_000 });

  const link = await loginLink(page, email);
  await page.goto(link);
  await expect(page).toHaveURL(/\/suivi\/confidentialite$/);
  await page.getByRole("button", { name: "J'accepte et je continue" }).click();
  await expect(page).toHaveURL(/\/suivi\/role$/);
  await page.getByRole("button", { name: /Je suis parent/ }).click();

  await page.getByRole("link", { name: "Ajouter un enfant" }).click();
  await page.getByLabel("Pseudo").fill("Léo");
  await page.getByLabel("Classe").selectOption("cm2");
  await page.getByRole("button", { name: "Créer le profil" }).click();
  await expect(page.getByRole("heading", { name: "Léo" })).toBeVisible();
  await expect(page.getByText("Rien sur les 30 derniers jours.")).toBeVisible();
  await expect(page.getByText("Rien joué sur cette période.")).toBeVisible(); // réussites et points à travailler : vide

  // son code (CM2 : des chiffres), sa carte, puis un appareil relié avec la carte et le code, comme le jeu
  await page.getByRole("link", { name: "Choisir son code" }).click();
  for (const d of "4071") await page.locator(".pin-key", { hasText: d }).click();
  await page.getByRole("button", { name: "Enregistrer le code" }).click();
  await page.getByRole("button", { name: "Créer la carte" }).click();
  const code = (await page.locator(".lc-code").first().textContent()) ?? "";
  expect(code).toMatch(/^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
  await expect(page.locator(".lc-qr path").first()).toHaveAttribute("d", /^M/);
  const device = await request.newContext({ baseURL: "https://app.revision-quest.localhost", ignoreHTTPSErrors: true });
  const paired = await device.post("/api/devices/pairings", { data: { card: code.toLowerCase(), pin: "4071", label: "Tablette du salon" }, headers: { Origin: "https://app.revision-quest.localhost" } });
  expect(paired.status()).toBe(201);
  await device.dispose();
  await page.goBack();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Léo" })).toBeVisible();
  await expect(page.locator(".devices li")).toContainText("Tablette du salon");
  await page.getByText("Sans carte : un code à usage unique").click();
  await page.getByRole("button", { name: "Créer un code" }).click();
  await expect(page.locator(".pairing-code")).toHaveText(/^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
  await page.locator(".devices li").getByRole("button", { name: "Retirer" }).click();
  await page.locator(".devices li").getByRole("button", { name: "Retirer" }).click();
  await expect(page.getByText("Aucun appareil relié pour l'instant.")).toBeVisible();

  // le même lien ne marche qu'une fois : retour à la connexion, avec un message
  await page.goto(link);
  await expect(page).toHaveURL(/\/suivi\/$/); // déjà connecté : le lien refusé ne ferme pas la session
  await page.getByRole("button", { name: "Se déconnecter" }).click();
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
  await page.goto(link);
  await expect(page.getByRole("alert")).toContainText("ne marche plus");
  await page.getByLabel("Adresse e-mail").fill(email);

  // un nouveau lien ; un deuxième profil, supprimé tout de suite (seul parent)
  await page.getByRole("button", { name: "Recevoir un lien" }).click();
  const again = await loginLink(page, email, link);
  await page.goto(again);
  await page.getByRole("link", { name: "Ajouter un enfant" }).click();
  await page.getByLabel("Pseudo").fill("Tom");
  await page.getByRole("button", { name: "Créer le profil" }).click();
  await page.getByRole("link", { name: "Modifier" }).click();
  await page.getByRole("button", { name: "Supprimer le profil" }).click();
  await page.getByRole("button", { name: "Supprimer", exact: true }).click();
  await expect(page.locator(".note.ok")).toHaveText("Profil supprimé.");
  await expect(page.locator(".child-card")).toHaveCount(1);

  // ses données exportées, puis le compte supprimé avec Léo (le compte de ce parcours ne reste pas)
  await page.getByRole("link", { name: "Mon compte" }).click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Télécharger mes données" }).click();
  const file = await (await download).path();
  const data = JSON.parse(readFileSync(file, "utf8")) as { adult: { email: string }; children: { child: { pseudo: string } }[] };
  expect(data.adult.email).toBe(email);
  expect(data.children.map((c) => c.child.pseudo)).toEqual(["Léo"]);
  await expect(page.getByText("Supprimés aussi")).toContainText("Léo");
  await page.getByLabel("Je comprends que c'est définitif.").check();
  await page.getByRole("button", { name: "Supprimer mon compte" }).click();
  await expect(page.locator(".note.ok")).toContainText("Votre compte est supprimé.");
  expect((await page.request.get("/api/me")).status()).toBe(401);
});
