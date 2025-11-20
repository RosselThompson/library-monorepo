
export default [
  {
    files: ["web/**/*.{ts,tsx}"],
    languageOptions: {
      parser: require("@typescript-eslint/parser"),
      parserOptions: {
        project: "./web/tsconfig.json",
        tsconfigRootDir: __dirname,
        ecmaFeatures: { jsx: true },
        sourceType: "module"
      }
    },
    rules: {
      "react/react-in-jsx-scope": "off"
    }
  },
  {
    files: ["api/**/*.ts"],
    languageOptions: {
      parser: require("@typescript-eslint/parser"),
      parserOptions: {
        project: "./api/tsconfig.json",
        tsconfigRootDir: __dirname
      }
    }
  }
];
