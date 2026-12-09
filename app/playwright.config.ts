// Tests de bout en bout de l'espace adulte, API simulée (tests/e2e). Les parcours contre la vraie API (Docker) sont
// dans playwright.api.config.ts.
import { defineConfig, devices } from "@playwright/test";

const PORT = 4174;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://127.0.0.1:${PORT}`, trace: "retain-on-failure", locale: "fr-FR", timezoneId: "Europe/Paris" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: `node tests/e2e/server.js`, url: `http://127.0.0.1:${PORT}/suivi/`, reuseExistingServer: !process.env.CI, env: { PORT: String(PORT) } },
});
