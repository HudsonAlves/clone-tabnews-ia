import { spawn } from "node:child_process";

const PORTA = 3100;
const BASE_URL = `http://localhost:${PORTA}`;

async function esperarServidor(url, tempoLimiteMs = 30_000) {
  const inicio = Date.now();

  while (Date.now() - inicio < tempoLimiteMs) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${url} a tempo.`);
}

export default async function setup({ provide }) {
  // `detached` cria um grupo de processos próprio, para que o teardown
  // consiga encerrar o servidor e qualquer processo filho dele.
  const servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    detached: true,
    stdio: "ignore",
  });

  provide("baseUrl", BASE_URL);

  try {
    await esperarServidor(BASE_URL);
  } catch (erro) {
    process.kill(-servidor.pid, "SIGTERM");
    throw erro;
  }

  return () => {
    process.kill(-servidor.pid, "SIGTERM");
  };
}
