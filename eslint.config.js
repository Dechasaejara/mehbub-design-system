import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import tseslint from "typescript-eslint";

const sharedPackages = [
  "packages/tokens/**/*.{ts,tsx}",
  "packages/themes/**/*.{ts,tsx}",
  "packages/utils/**/*.{ts,tsx}",
  "packages/icons/**/*.{ts,tsx}",
  "packages/react-native/**/*.{ts,tsx}",
  "packages/brand-*/**/*.{ts,tsx}",
];

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/.next/**",
      "**/storybook-static/**",
      "**/out/**",
      "**/node_modules/**",
      "**/generated/**",
      "artifacts/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,js,mjs}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: { ...globals.node },
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],
    },
  },
  {
    files: [
      "packages/react/**/*.{ts,tsx}",
      "apps/**/*.{ts,tsx}",
      "examples/**/*.{ts,tsx}",
    ],
    languageOptions: {
      globals: { ...globals.browser },
    },
    plugins: {
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
    },
  },
  {
    files: sharedPackages,
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "react-dom",
              message: "Shared/native packages must not import react-dom.",
            },
            {
              name: "react-dom/server",
              message: "Shared/native packages must not import react-dom.",
            },
          ],
          patterns: [
            {
              group: ["*.css", "*.scss"],
              message: "Shared/native packages must not import CSS.",
            },
          ],
        },
      ],
    },
  },
);
