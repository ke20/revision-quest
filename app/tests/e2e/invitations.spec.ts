import { child, LEO, mockApi, OTHER, progressOf } from "./api";
import { expect, test, today } from "./fixtures";

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;

test("a parent invites another parent from the child page; the invitation waits and can be cancelled", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], progress: { [LEO.id]: progressOf(LEO, today()) } });
  await page.goto("/suivi/enfants/" + LEO.id);

  const parents = page.locator("#parents");
  await expect(parents.locator(".guardians li")).toHaveCount(1);
  await expect(parents).toContainText("p•••@example.org");
  await expect(parents.locator(".tag")).toHaveText("Vous");

  const email = parents.getByLabel("Adresse e-mail du parent à inviter");
  await email.fill("parent@example.org");
  await parents.getByRole("button", { name: "Inviter" }).click();
  await expect(parents.getByRole("alert")).toHaveText("Cette adresse suit déjà Léo.");

  await email.fill(" mamie@example.org ");
  await parents.getByRole("button", { name: "Inviter" }).click();
  await expect(parents.getByRole("status")).toHaveText("Invitation envoyée à m•••@example.org, valable jusqu'au mer. 16 déc., 11:00.");
  await expect(parents.getByRole("alert")).toHaveCount(0);
  await expect(email).toHaveValue("");
  await expect(parents.locator(".guardians li").nth(1)).toContainText("m•••@example.org");
  await expect(parents.locator(".guardians li").nth(1)).toContainText("Invitation en attente");
  expect(api.requests.filter((r) => r.method === "POST" && r.path.endsWith("/invitations")).map((r) => r.body)).toEqual([{ email: "parent@example.org" }, { email: "mamie@example.org" }]);
  expect(await page.evaluate(noOverflow)).toBe(true);

  await parents.getByRole("button", { name: "Annuler l'invitation" }).click();
  await expect(parents.locator(".guardians li")).toHaveCount(1);
  expect(api.invitations[LEO.id]).toEqual([]);
});

test("four parents, invitations included: inviting is no longer offered", async ({ page }) => {
  const leo = { ...LEO, guardians: [...LEO.guardians, OTHER] };
  const pending = (id: string, hint: string) => ({ id, emailHint: hint, invitedBy: OTHER.adultId, createdAt: "2026-12-09T10:00:00Z", expiresAt: "2026-12-16T10:00:00Z" });
  await mockApi(page, {
    children: [leo],
    progress: { [leo.id]: progressOf(leo, today()) },
    invitations: { [leo.id]: [pending("8e7d6c5b-4a39-4281-9f0e-1d2c3b4a5968", "m•••@example.org"), pending("9f8e7d6c-5b4a-4392-8a1f-2e3d4c5b6a79", "b•••@example.org")] },
  });
  await page.goto("/suivi/enfants/" + leo.id);

  const parents = page.locator("#parents");
  await expect(parents.locator(".guardians li")).toHaveCount(4);
  await expect(parents).toContainText("Léo a déjà 4 parents, invitations comprises : c'est le maximum.");
  await expect(parents.getByRole("button", { name: "Inviter" })).toHaveCount(0);
});

test("invitations received: one accepted (the child joins the list), one refused", async ({ page }) => {
  const tom = { ...child("1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", "Tom", "cp", "🐸"), guardians: [OTHER, ...LEO.guardians] };
  const zoe = child("2d0e7c3a-5f4b-4e8d-9c9a-3f4e5d6c7b82", "Zoé", "ce1", "🐼");
  const api = await mockApi(page, {
    received: [
      { invitation: { id: "3e1f8d4b-6a5c-4f9e-8dab-4a5f6e7d8c93", child: { id: tom.id, pseudo: tom.pseudo, avatar: tom.avatar }, invitedByHint: "a•••@example.org", expiresAt: "2026-12-16T10:00:00Z" }, child: tom },
      { invitation: { id: "4f2a9e5c-7b6d-4a0f-9ebc-5b6a7f8e9da4", child: { id: zoe.id, pseudo: zoe.pseudo, avatar: zoe.avatar }, invitedByHint: "a•••@example.org", expiresAt: "2026-12-17T10:00:00Z" }, child: zoe },
    ],
  });
  await page.goto("/suivi/");

  const received = page.locator(".invitations");
  await expect(received.getByRole("heading", { name: "Invitations reçues" })).toBeVisible();
  await expect(received.locator("li")).toHaveCount(2);
  await expect(received.locator("li").first()).toContainText("🐸 Tom");
  await expect(received.locator("li").first()).toContainText("a•••@example.org vous invite à suivre sa progression");
  await expect(received.locator("li").first()).toContainText("jusqu'au mer. 16 déc., 11:00");
  expect(await page.evaluate(noOverflow)).toBe(true);

  await received.locator("li").first().getByRole("button", { name: "Accepter" }).click();
  await expect(page.locator(".note.ok")).toHaveText("Vous suivez maintenant Tom.");
  await expect(page.getByRole("link", { name: /Tom/ })).toBeVisible();
  await expect(received.locator("li")).toHaveCount(1);

  await received.getByRole("button", { name: "Refuser" }).click();
  await expect(page.locator(".invitations")).toHaveCount(0);
  expect(api.received).toEqual([]);
  expect(api.children.map((c) => c.pseudo)).toEqual(["Tom"]);
});

test("an invitation that is no longer valid: a message, it goes away", async ({ page }) => {
  const tom = child("1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", "Tom", "cp", "🐸");
  const api = await mockApi(page, {
    received: [{ invitation: { id: "3e1f8d4b-6a5c-4f9e-8dab-4a5f6e7d8c93", child: { id: tom.id, pseudo: tom.pseudo, avatar: tom.avatar }, invitedByHint: "a•••@example.org", expiresAt: "2026-12-16T10:00:00Z" }, child: tom }],
  });
  await page.goto("/suivi/");
  await expect(page.locator(".invitations li")).toHaveCount(1);

  // annulée par l'autre parent entre-temps
  api.received = [];
  await page.getByRole("button", { name: "Accepter" }).click();
  await expect(page.getByRole("alert")).toHaveText("Cette invitation n'est plus valable.");
  await expect(page.locator(".invitations")).toHaveCount(0);
});
