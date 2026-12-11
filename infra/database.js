import { Pool } from "pg";

const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  connectionTimeoutMillis: 5000,
});

// Sem este listener, a queda de uma conexão ociosa (ex.: o banco reiniciou)
// derrubaria o processo inteiro.
pool.on("error", (erro) => {
  console.error("Erro em uma conexão ociosa com o banco:", erro);
});

export default pool;
