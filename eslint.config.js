import js from "@eslint/js";
import ts from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
  globalIgnores(["dist/", "docs/", "requirements/"]),
  js.configs.recommended,
  ts.configs.strict,
  ts.configs.stylistic,
);
