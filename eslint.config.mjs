import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "public/**"]),
  {
    rules: {
      // The original site uses plain <img> with explicit dimensions and
      // object-fit classes; keeping them preserves pixel-identical rendering.
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
