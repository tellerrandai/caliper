export default {
  jsPlugins: ["@stylistic/eslint-plugin"],
  ignorePatterns: ["dist/**", ".wrangler/**"],
  rules: {
    "sort-imports": [
      "error",
      { ignoreDeclarationSort: true, ignoreCase: true },
    ],
    curly: ["error", "all"],
    "no-duplicate-imports": "error",
    "no-debugger": "error",
    "no-constant-condition": "error",
    "@stylistic/padding-line-between-statements": [
      "error",
      { blankLine: "always", prev: "import", next: "*" },
      { blankLine: "any", prev: "import", next: "import" },
      { blankLine: "always", prev: "*", next: "return" },
      { blankLine: "always", prev: "*", next: "block-like" },
      { blankLine: "always", prev: "block-like", next: "*" },
    ],
  },
};
