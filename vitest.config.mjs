import { defineConfig } from "vitest/config";

// O `next start` não lê o .env.development, então as credenciais do banco são
// carregadas aqui e herdadas pelo servidor e pelos testes.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção antes dos testes e o desliga no fim.
    globalSetup: ["./tests/global-setup.js"],
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
