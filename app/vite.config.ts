/// <reference types="vitest/config" />
// Espace adulte : construit dans dist/, servi sous /suivi par Caddy (api/frankenphp/Caddyfile), sur le domaine du jeu
// et de l'API (cookie de session, CSP connect-src 'self').
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/suivi/",
  plugins: [vue()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    // aucune ressource en data: (la CSP les accepte pour les images seulement)
    assetsInlineLimit: 0,
  },
  test: {
    include: ["tests/unit/**/*.test.ts"],
  },
});
