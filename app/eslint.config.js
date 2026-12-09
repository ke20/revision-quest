// Espace adulte : TypeScript et composants Vue (vue-tsc vérifie les types, ESLint le reste).
import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import globals from "globals";
import ts from "typescript-eslint";

export default ts.config(
  { ignores: ["dist/**", "node_modules/**", "test-results/**", "playwright-report/**", "src/api/schema.d.ts"] },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...vue.configs["flat/recommended"],
  {
    files: ["**/*.vue"],
    languageOptions: { parserOptions: { parser: ts.parser } },
  },
  {
    languageOptions: { globals: { ...globals.browser } },
    rules: {
      // le HTML d'un pack ou de l'API ne s'affiche jamais tel quel
      "vue/no-v-html": "error",
      "vue/multi-word-component-names": "off",
      "vue/max-attributes-per-line": "off",
      "vue/singleline-html-element-content-newline": "off",
      "vue/html-self-closing": "off",
    },
  },
  {
    files: ["tests/**/*.ts", "tests/**/*.js", "*.config.ts", "*.config.js"],
    languageOptions: { globals: { ...globals.node } },
  },
);
