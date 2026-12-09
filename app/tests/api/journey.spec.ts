// Le parcours d'un parent contre la vraie API : lien de connexion reçu par e-mail (Mailpit), confidentialité, profil
// d'un enfant, suivi vide, déconnexion. Le compte créé est supprimé à la fin.
import { expect, test, type Page } from "@playwright/test";

const MAILPIT = "https://mail.revision-quest.localhost";

/** Le lien de connexion du dernier e-mail reçu par cette adresse, autre que `except` (Mailpit, lu par le navigateur :
    *.localhost). */
async function loginLink(page: Page, email: string, except = ""): Promise<string> {
  const mail = await page.context().newPage();
  try {
    for (let i = 0; i < 40; i++) {
      await mail.goto(MAILPIT + "/api/v1/search?query=" + encodeURIComponent("to:" + email));
      const found = JSON.parse((await mail.locator("body").textContent()) ?? "{}") as { messages?: { ID: string }[] };
      const id = found.messages?.[0]?.ID;
      if (id) {
        await mail.goto(MAILPIT + "/api/v1/message/" + id);
        const message = JSON.parse((await mail.locator("body").textContent()) ?? "{}") as { Text?: string };
        const link = message.Text?.match(/https:\/\/revision-quest\.localhost\/api\/auth\/check\?\S+/)?.[0];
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
  await page.getByRole("button", { name: "Recevoir un lien" }).click();
  await expect(page.getByRole("status")).toContainText(email);

  const link = await loginLink(page, email);
  await page.goto(link);
  await expect(page).toHaveURL(/\/suivi\/confidentialite$/);
  await page.getByRole("button", { name: "J'accepte et je continue" }).click();

  await page.getByRole("link", { name: "Ajouter un enfant" }).click();
  await page.getByLabel("Pseudo").fill("Léo");
  await page.getByLabel("Classe").selectOption("cm2");
  await page.getByRole("button", { name: "Créer le profil" }).click();
  await expect(page.getByRole("heading", { name: "Léo" })).toBeVisible();
  await expect(page.getByText("Rien encore.")).toBeVisible();
  await expect(page.getByText("Aucune erreur enregistrée.")).toBeVisible();

  // le même lien ne marche qu'une fois : retour à la connexion, avec un message
  await page.goto(link);
  await expect(page).toHaveURL(/\/suivi\/$/); // déjà connecté : le lien refusé ne ferme pas la session
  await page.getByRole("button", { name: "Se déconnecter" }).click();
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
  await page.goto(link);
  await expect(page.getByRole("alert")).toContainText("ne marche plus");
  await page.getByLabel("Adresse e-mail").fill(email);

  // nettoyage : un nouveau lien, puis le compte et l'enfant de ce parcours supprimés
  await page.getByRole("button", { name: "Recevoir un lien" }).click();
  const again = await loginLink(page, email, link);
  await page.goto(again);
  const deleted = await page.request.delete("/api/me", { headers: { Origin: "https://revision-quest.localhost" } });
  expect(deleted.status()).toBe(200);
});
