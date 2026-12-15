import mysql from "mysql2/promise";
import type {
  PoolConnection,
  RowDataPacket,
  ResultSetHeader,
} from "mysql2/promise";
const { DATABASE_URL, host, DB_PORT, user, password, database } = process.env;
if (!DATABASE_URL && !(host && DB_PORT && user && password && database)) {
  throw new Error("Configure DATABASE_URL ou os campos de conexão no .env.");
}
export const pool = mysql.createPool({
  ...(DATABASE_URL
    ? { uri: DATABASE_URL }
    : { host, port: Number(DB_PORT), user, password, database }),
  timezone: "Z",
});
export type DB = PoolConnection;
export async function rows(
  db: DB,
  sql: string,
  ...args: (string | number | Date | null)[]
) {
  return (await db.execute<RowDataPacket[]>(sql, args))[0];
}
export async function run(
  db: DB,
  sql: string,
  ...args: (string | number | Date | null)[]
) {
  return (await db.execute<ResultSetHeader>(sql, args))[0].insertId;
}
export async function tx<T>(fn: (db: DB) => Promise<T>) {
  const db = await pool.getConnection();
  try {
    await db.query("SET TRANSACTION ISOLATION LEVEL READ COMMITTED");
    await db.beginTransaction();
    const result = await fn(db);
    await db.commit();
    return result;
  } catch (error) {
    await db.rollback();
    throw error;
  } finally {
    db.release();
  }
}
export function check(
  value: unknown,
  status = 403,
  message = "Acesso negado",
): asserts value {
  if (!value) throw Object.assign(new Error(message), { status });
}
export function field(value: unknown, max = 150) {
  check(
    typeof value === "string" && value.trim() && value.length <= max,
    400,
    "Confira os campos.",
  );
  return value.trim();
}
