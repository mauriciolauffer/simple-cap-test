import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import cds from '@sap/cds/eslint.config.mjs'

export default defineConfig(
  {
    ignores: ["dist/", "gen/", "app/"],
  },
  {
    extends: [cds.recommended, js.configs.recommended],
  }
);
