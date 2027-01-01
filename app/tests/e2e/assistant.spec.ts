import type { components } from "../../src/api/schema";
import { ASSISTANT_TOKEN, mockApi } from "./api";
import { expect, test } from "./fixtures";

type S = components["schemas"];

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;
const OLD: S["AssistantToken"] = { id: "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d", label: "Ancien ordinateur", createdAt: "2026-12-01T09:00:00Z", expiresAt: "2027-03-01T09:00:00Z", lastUsedAt: "2026-12-05T14:30:00Z" };

test("the AI assistant: the online connector only, a token shown once in its header, then revoked", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const api = await mockApi(page, { assistantTokens: [OLD] });
  await page.goto("/suivi/compte");
  await page.getByRole("link", { name: "Brancher mon assistant IA" }).click();
  await expect(page).toHaveURL(/\/suivi\/compte\/assistant$/);
  await expect(page.getByRole("heading", { name: "Assistant IA" })).toBeVisible();
  await expect(page.locator(".assistant-rights li", { hasText: "Il ne peut pas" })).toContainText("voir vos enfants ni vos classes, donner un chapitre, ni en supprimer un");
  await expect(page.locator(".assistant-tokens li")).toHaveCount(1);
  await expect(page.locator(".assistant-tokens li").first()).toContainText("Ancien ordinateur");
  await expect(page.locator(".assistant-tokens li").first()).toContainText("dernier usage le");

  // avant tout jeton : l'adresse à copier, l'en-tête incomplet, l'option avancée repliée
  const origin = new URL(page.url()).origin;
  const online = page.locator(".assistant-online");
  await expect(online.getByRole("heading", { name: "claude.ai (ou un autre assistant en ligne)" })).toBeVisible();
  await expect(online).toContainText("Le forfait gratuit de claude.ai permet un connecteur personnalisé.");
  await expect(page.getByLabel("URL du serveur")).toHaveValue(origin + "/mcp");
  await expect(online).toContainText("Valeur : Bearer rq_at_…");
  await expect(online.locator(".assistant-steps li")).toHaveCount(5);
  await expect(online.locator(".assistant-steps")).toContainText("« Aucune connexion »");
  // site de production (hors de *.localhost) : pas de configuration locale
  await expect(page.locator(".assistant-advanced")).toHaveCount(0);
  await expect(page.getByText("Claude Desktop")).toHaveCount(0);
  await online.locator(".prompt-box", { hasText: "URL du serveur" }).getByRole("button", { name: "Copier" }).click();
  await expect(page.getByText("Adresse copiée.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(origin + "/mcp");

  await page.getByLabel("Nom du jeton").fill("  claude.ai sur mon téléphone ");
  await page.getByRole("button", { name: "Créer un jeton" }).click();
  await expect(online.locator(".note.warn")).toContainText("Jeton « claude.ai sur mon téléphone » créé");
  expect(api.requests.find((r) => r.method === "POST" && r.path === "/me/assistant-tokens")?.body).toEqual({ label: "claude.ai sur mon téléphone" });
  await expect(page.getByLabel("Valeur de l'en-tête")).toHaveValue("Bearer " + ASSISTANT_TOKEN);
  await online.locator(".prompt-box", { hasText: "Valeur de l'en-tête" }).getByRole("button", { name: "Copier" }).click();
  await expect(page.getByText("En-tête copié.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Bearer " + ASSISTANT_TOKEN);
  expect(await page.evaluate(noOverflow)).toBe(true);

  await expect(page.locator(".assistant-tokens li")).toHaveCount(2);
  await expect(page.locator(".assistant-tokens li").first()).toContainText("jamais utilisé");

  // montré une seule fois : masqué, il ne revient pas (ni en rechargeant)
  await page.getByRole("button", { name: "J'ai copié, masquer" }).click();
  await expect(page.getByLabel("Valeur de l'en-tête")).toHaveCount(0);
  await expect(page.locator(".assistant-online")).toContainText("Valeur : Bearer rq_at_…");
  await page.reload();
  await expect(page.locator(".assistant-tokens li")).toHaveCount(2);
  await expect(page.getByText(ASSISTANT_TOKEN)).toHaveCount(0);
  await expect(page.getByLabel("Valeur de l'en-tête")).toHaveCount(0);

  const createdId = api.assistantTokens.find((t) => t.label === "claude.ai sur mon téléphone")?.id;
  const created = page.locator(".assistant-tokens li", { hasText: "claude.ai sur mon téléphone" });
  await created.getByRole("button", { name: "Révoquer" }).click();
  await expect(created.locator(".confirm")).toContainText("Révoquer ce jeton ?");
  await created.getByRole("button", { name: "Annuler" }).click();
  await expect(created.locator(".confirm")).toHaveCount(0);
  await created.getByRole("button", { name: "Révoquer" }).click();
  await created.locator(".confirm").getByRole("button", { name: "Révoquer" }).click();
  await expect(page.locator(".note.ok")).toContainText("Jeton révoqué");
  await expect(page.locator(".assistant-tokens li")).toHaveCount(1);
  await expect(page.locator(".assistant-tokens li")).toContainText("Ancien ordinateur");
  expect(api.requests.filter((r) => r.method === "DELETE").map((r) => r.path)).toEqual(["/me/assistant-tokens/" + createdId]);
});

test("the AI assistant on the development site: the local setup for tests, folded", async ({ page }) => {
  await mockApi(page);
  // *.localhost : le navigateur l'envoie sur la machine, comme le site de développement
  const origin = "http://revision-quest.localhost:" + new URL(test.info().project.use.baseURL ?? "").port;
  await page.goto(origin + "/suivi/compte/assistant");
  const advanced = page.locator(".assistant-advanced");
  await expect(advanced).not.toHaveAttribute("open");
  await expect(advanced).toContainText("Créez un jeton plus bas");

  await page.getByLabel("Nom du jeton").fill("Claude Code");
  await page.getByRole("button", { name: "Créer un jeton" }).click();
  await expect(page.getByLabel("Configuration de Claude Desktop")).toBeHidden();
  await advanced.locator("summary").click();
  await expect(page.locator(".assistant-setup")).toContainText("Node.js 22.18 ou plus récent");
  await expect(page.locator(".assistant-setup")).toContainText("mcp/README.md");
  // la configuration porte l'adresse de l'API du site, le jeton et le certificat local accepté
  const desktop = JSON.parse(await page.getByLabel("Configuration de Claude Desktop").inputValue());
  expect(desktop.mcpServers["revision-quest"]).toEqual({ command: "node", args: ["<chemin>/revision-quest/mcp/src/index.ts"], env: { RQ_API_URL: origin + "/api", RQ_TOKEN: ASSISTANT_TOKEN, NODE_TLS_REJECT_UNAUTHORIZED: "0" } });
  await expect(page.getByLabel("Commande pour Claude Code")).toHaveValue(`claude mcp add revision-quest --env RQ_API_URL=${origin}/api --env RQ_TOKEN=${ASSISTANT_TOKEN} --env NODE_TLS_REJECT_UNAUTHORIZED=0 -- node "<chemin>/revision-quest/mcp/src/index.ts"`);
  expect(await page.evaluate(noOverflow)).toBe(true);
});

test("the AI assistant: five tokens at most", async ({ page }) => {
  const five = Array.from({ length: 5 }, (_, i): S["AssistantToken"] => ({ ...OLD, id: OLD.id.slice(0, -1) + i, label: "Jeton " + (i + 1) }));
  await mockApi(page, { assistantTokens: five });
  await page.goto("/suivi/compte/assistant");
  await expect(page.locator(".assistant-tokens li")).toHaveCount(5);
  await expect(page.getByText("5 jetons au plus")).toBeVisible();
  await expect(page.getByRole("button", { name: "Créer un jeton" })).toHaveCount(0);
});
