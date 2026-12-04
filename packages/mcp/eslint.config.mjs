import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  { ignores: ["node_modules/**", "dist/**"] },
  ...tseslint.configs.strict,
  {
    rules: {
      curly: ["error", "all"],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/consistent-type-assertions": ["error", { assertionStyle: "never" }],
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "no-restricted-syntax": [
        "error",
        { selector: "TSEnumDeclaration[const=true]", message: "Use a plain string enum, never const enum." },
        { selector: "TSEnumMember:not([initializer])", message: "Enums are string enums." },
        { selector: "ConditionalExpression ConditionalExpression", message: "No nested ternaries." },
      ],
    },
  },
]);
