import { afterAll, beforeAll, describe, expect, inject, test } from "vitest";
import database from "../../../infra/database";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  let conexao;

  // Mantém uma conexão aberta para conferir a resposta com o banco real.
  beforeAll(async () => {
    conexao = await database.connect();
  });

  afterAll(async () => {
    conexao?.release();
    await database.end();
  });

  test("retorna a data atual e os dados do banco", async () => {
    const antes = Date.now();
    const resposta = await fetch(`${baseUrl}/api/v1/status`);
    const depois = Date.now();

    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const atualizadoEm = new Date(corpo.updated_at);
    expect(atualizadoEm.toISOString()).toBe(corpo.updated_at);
    expect(atualizadoEm.getTime()).toBeGreaterThanOrEqual(antes);
    expect(atualizadoEm.getTime()).toBeLessThanOrEqual(depois);

    const { version, max_connections, opened_connections } =
      corpo.dependencies.database;

    const { rows } = await conexao.query("SHOW max_connections");
    expect(version).toBe("19.0");
    expect(max_connections).toBe(Number(rows[0].max_connections));

    // Pelo menos a conexão deste teste e a do servidor.
    expect(opened_connections).toBeGreaterThanOrEqual(2);
    expect(opened_connections).toBeLessThanOrEqual(max_connections);
  });
});
