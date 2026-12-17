// Parcours de l'espace adulte contre la vraie API (Docker : mise run up, ou le job CI « Espace adulte »). Les e-mails
// de connexion se lisent dans Mailpit. Certificat local de Caddy (tls internal) : accepté ici seulement.
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/api",
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["list"], ["html", { open: "never", outputFolder: "playwright-report-api" }]] : "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: "https://app.revision-quest.localhost",
    ignoreHTTPSErrors: true,
    locale: "fr-FR",
    timezoneId: "Europe/Paris",
    trace: "retain-on-failure",
  },
});
