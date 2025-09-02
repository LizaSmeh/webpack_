import eslint from "@eslint/js";
import globals from "globals";

export default [
eslint.configs.recommended,
  {
    ignores: [
      "node_modules",
      "dist"
      ],
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node, 
      },
    },
     rules: {
      "no-console": "off", 
      "eqeqeq": "error",   
     "no-unused-vars": ["warn", { "varsIgnorePattern": "_style_css__WEBPACK_IMPORTED_MODULE_0__" }],
    },
  },
];