import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção antes dos testes e o desliga no fim.
    globalSetup: ["./tests/global-setup.js"],
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
