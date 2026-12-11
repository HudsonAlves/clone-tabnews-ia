import database from "../../../../infra/database";

// O status precisa ser lido a cada requisição, nunca gerado no build.
export const dynamic = "force-dynamic";

export async function GET() {
  const resultado = await database.query(`
    SELECT
      split_part(current_setting('server_version'), ' ', 1) AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections
  `);

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: resultado.rows[0],
    },
  });
}
