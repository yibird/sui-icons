import { defineConfig } from "vite-plus";
import solid from "@solidjs/vite-plugin";
import path from "node:path";

export default defineConfig({
  plugins: [solid()],
  build: {
    target: "esnext",
    outDir: "es",
    emptyOutDir: true,
    lib: {
      entry: path.resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      fileName: () => "index.js",
    },
    rolldownOptions: {
      external: [/^solid-js(\/|$)/, /^@solidjs\//],
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
    },
  },
  fmt: {
    printWidth: 100,
    tabWidth: 2,
    useTabs: false,
    semi: true,
    singleQuote: false,
    trailingComma: "es5",
    endOfLine: "lf",
    ignorePatterns: ["es/**", "node_modules/**", "src/icons/**", "pnpm-lock.yaml"],
  },
  lint: {
    ignorePatterns: ["es/**", "node_modules/**", "src/icons/**"],
    categories: {
      correctness: "error",
      suspicious: "warn",
    },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "no-debugger": "error",
    },
  },
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
