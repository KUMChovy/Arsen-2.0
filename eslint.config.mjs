import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: ["**/dist/**", "**/coverage/**", "**/android/**", "**/ios/**", "**/.expo/**"],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
);
