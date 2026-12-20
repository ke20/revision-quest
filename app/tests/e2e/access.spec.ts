import type { components } from "../../src/api/schema";
import { child, LEO, mockApi } from "./api";
import { expect, test } from "./fixtures";

type S = components["schemas"];

const empty = (c: S["Child"]): S["ChildProgress"] => ({ child: c, save: null, worlds: [], mistakes: [], playTime: [] });
const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;

test("a new child: its code chosen with the digits keypad, then its card printed", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], progress: { [LEO.id]: empty(LEO) } });
  await page.goto("/suivi/enfants/" + LEO.id);
  await expect(page.locator(".note.info")).toContainText("reliez l'appareil où il joue");
  await page.getByRole("link", { name: "relier un appareil" }).click();
  await expect(page.locator("#appareils")).toContainText("À choisir avec lui.");
  await page.getByRole("link", { name: "Choisir son code" }).click();

  await expect(page.getByRole("heading", { name: "Le code de Léo" })).toBeVisible();
  const save = page.getByRole("button", { name: "Enregistrer le code" });
  for (const d of "1234") await page.locator(".pin-key", { hasText: d }).click();
  await save.click();
  await expect(page.locator(".field-error")).toHaveText("Ce code est trop facile à deviner (une suite).");
  await expect(save).toBeDisabled();
  for (const d of "4071") await page.locator(".pin-key", { hasText: d }).click();
  await save.click();

  await expect(page.locator(".note.ok")).toHaveText("Code enregistré. Créez maintenant la carte de connexion.");
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("button", { name: "Créer la carte" }).click();
  const card = page.locator(".login-card").first();
  await expect(card.locator(".lc-code")).toHaveText("B4WT-9KHE");
  await expect(card.locator(".lc-who")).toHaveText("🦊 Léo");
  await expect(card.locator(".lc-kind")).toHaveText("🔢 Ton code\u00a0: des chiffres");
  await expect(card.locator(".lc-qr path")).toHaveAttribute("d", /^M/);
  expect(await page.evaluate(noOverflow)).toBe(true);
  await expect(page.locator(".login-card:visible")).toHaveCount(1); // une seule à l'écran

  await page.getByLabel("Nombre de cartes sur la page").selectOption("4");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".login-card:visible")).toHaveCount(4);
  await expect(page.locator(".top")).toBeHidden();
  await expect(page.getByRole("button", { name: "Créer la carte" })).toBeHidden();
  await page.emulateMedia({ media: "screen" });

  expect(api.requests.filter((r) => r.method === "PUT").map((r) => r.body)).toEqual([{ pin: "1234" }, { pin: "4071" }]);
  expect(api.requests.filter((r) => r.path.endsWith("/login-card")).length).toBe(1);
});

test("a child in CP chooses 2 pictures", async ({ page }) => {
  const tom = child("1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", "Tom", "cp", "🐸");
  tom.pinKind = "emoji2";
  const api = await mockApi(page, { children: [tom] });
  await page.goto("/suivi/enfants/" + tom.id + "/code");
  await expect(page.locator(".pin-key")).toHaveCount(25);
  await page.getByRole("button", { name: "🐶" }).click();
  await page.getByRole("button", { name: "🐱" }).click();
  await page.getByRole("button", { name: "⌫ Effacer" }).click();
  await page.getByRole("button", { name: "🐰" }).click();
  await page.getByRole("button", { name: "🚀" }).click(); // déjà 2 images : ignorée
  await expect(page.locator(".pin-slot.on")).toHaveText(["🐶", "🐰"]);
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("button", { name: "Enregistrer le code" }).click();
  await expect(page).toHaveURL(/\/carte\?code=1$/);
  expect(api.requests.find((r) => r.method === "PUT")?.body).toEqual({ pin: "🐶🐰" });
});

test("a child now in CE2 with a code of pictures: the new code is digits, and the card must be printed again", async ({ page }) => {
  const tom = { ...child("1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", "Tom", "ce2", "🐸"), hasPin: true, pinKind: "emoji2" as const };
  await mockApi(page, { children: [tom] });
  await page.goto("/suivi/enfants/" + tom.id + "/code");
  await expect(page.locator(".pin-key")).toHaveCount(10);
  for (const d of "4071") await page.locator(".pin-key", { hasText: d }).click();
  await page.getByRole("button", { name: "Enregistrer le code" }).click();
  await expect(page).toHaveURL(/\/carte\?code=type$/);
  await expect(page.locator(".note.ok")).toContainText("d'un autre type que l'ancien");
  await page.getByRole("button", { name: "Créer la carte" }).click();
  await expect(page.locator(".login-card").first().locator(".lc-kind")).toHaveText("🔢 Ton code\u00a0: des chiffres");
});

test("a card without a code is not created; a lost card is deactivated", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO] });
  await page.goto("/suivi/enfants/" + LEO.id + "/carte");
  await expect(page.locator(".note.warn")).toContainText("Choisissez d'abord son code");
  await expect(page.getByRole("button", { name: "Créer la carte" })).toHaveCount(0);

  api.children = [{ ...LEO, hasPin: true }];
  await page.reload();
  await page.getByRole("button", { name: "Désactiver la carte" }).click();
  await page.getByRole("button", { name: "Désactiver", exact: true }).click();
  await expect(page.locator(".note.ok")).toContainText("Carte désactivée");
  expect(api.requests.filter((r) => r.method === "DELETE").map((r) => r.path)).toEqual(["/children/" + LEO.id + "/login-card"]);
});

test("a parent's code, then the devices: renamed, removed", async ({ page }) => {
  const leo = { ...LEO, hasPin: true };
  const tablet: S["Device"] = { id: "9e8d7c6b-5a4f-4e3d-8c2b-1a0f9e8d7c6b", label: "Appareil du 08/12/2026", shared: false, createdAt: "2026-12-08T17:00:00Z", lastSyncAt: "2026-12-09T08:00:00Z" };
  const school: S["Device"] = { id: "8d7c6b5a-4f3e-4d2c-9b1a-0f9e8d7c6b5a", label: "Poste du CDI", shared: true, createdAt: "2026-12-08T09:00:00Z", lastSyncAt: null };
  const api = await mockApi(page, { children: [leo], progress: { [leo.id]: empty(leo) }, devices: { [leo.id]: [tablet, school] } });
  await page.goto("/suivi/enfants/" + leo.id);
  const access = page.locator("#appareils");
  await expect(access.locator(".access-steps h3")).toHaveText(["Son code secret", "Sa carte de connexion", "Dans le jeu, sur son appareil"]);
  await expect(access.locator(".access-steps li.done")).toHaveCount(2); // code choisi, appareils reliés
  await expect(access.getByRole("link", { name: "Créer et imprimer sa carte" })).toBeVisible();

  await access.getByText("Sans carte : un code à usage unique").click();
  await access.getByRole("button", { name: "Créer un code" }).click();
  await expect(access.locator(".pairing-code")).toHaveText("K7MP-4QXR");
  await expect(access.locator(".pairing")).toContainText("Encore 10 min");

  const items = access.locator(".devices li");
  await expect(items).toHaveCount(2);
  await expect(items.nth(1)).toContainText("Poste partagé");
  await expect(items.nth(1)).toContainText("jamais synchronisé");
  await items.first().getByRole("button", { name: "Renommer" }).click();
  await items.first().getByLabel("Nom de l'appareil").fill("Tablette chez papa");
  await items.first().getByRole("button", { name: "Enregistrer" }).click();
  await expect(items.first()).toContainText("Tablette chez papa");

  await items.nth(1).getByRole("button", { name: "Retirer" }).click();
  await expect(items.nth(1).locator(".confirm")).toContainText("Retirer cet appareil ?");
  expect(await page.evaluate(noOverflow)).toBe(true);
  await items.nth(1).getByRole("button", { name: "Retirer" }).click();
  await expect(items).toHaveCount(1);
  expect(api.requests.filter((r) => r.path.startsWith("/devices/")).map((r) => r.method + " " + r.path)).toEqual([
    "PATCH /devices/" + tablet.id,
    "DELETE /devices/" + school.id,
  ]);
});

test("« Relier cet appareil-ci » opens the game with a one-time code already typed", async ({ page }) => {
  const leo = { ...LEO, hasPin: true };
  await mockApi(page, { children: [leo], progress: { [leo.id]: empty(leo) }, devices: { [leo.id]: [] } });
  // le jeu, servi à la racine du même site
  await page.route((url) => url.pathname === "/", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<!DOCTYPE html><title>Jeu</title>" }));
  await page.goto("/suivi/enfants/" + leo.id);
  await page.locator("#appareils").getByRole("button", { name: "Relier cet appareil-ci" }).click();
  await expect(page).toHaveURL(/\/#relier=K7MP4QXR$/);
});
