// Chaque test vérifie qu'aucune erreur n'est passée dans la console (CSP, script, réseau inattendu).
import { test as base, expect } from "@playwright/test";

export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error" && !/status of (401|404|409|400)/.test(m.text())) errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(e.message));
    await use(errors);
    expect(errors, "erreurs dans la console").toEqual([]);
  }, { auto: true }],
});
export { expect };

/** Aujourd'hui à Paris (AAAA-MM-JJ), comme le graphique de temps de jeu. */
export const today = (): string => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
