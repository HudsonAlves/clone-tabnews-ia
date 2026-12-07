import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra a mensagem de em construção", async () => {
    const resposta = await fetch(baseUrl);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Em construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${baseUrl}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
