import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Runs the ported Brandalyze scoring-engine tests. Node environment (no DOM);
// the "@" alias mirrors tsconfig so the engine's imports resolve.
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
