// eslint.config.js
import { defineConfig } from "eslint/config";
import typescriptParser from "@typescript-eslint/parser";

export default defineConfig([
  {
    files: ["**/*.ts"],
    rules: {
      semi: "error",
      "prefer-const": "error",
    },
    languageOptions: {
      parser: typescriptParser,
    },
  },
]);
