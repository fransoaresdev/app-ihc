import { readFile, readdir } from "node:fs/promises";
import { pool, rows, run, tx } from "./db.ts";
for (const name of (await readdir("migrations")).sort()) {
  await tx(async (db) => {
    await run(
      db,
      "CREATE TABLE IF NOT EXISTS migrations(name VARCHAR(100) PRIMARY KEY) ENGINE=InnoDB",
    );
    if (
      (await rows(db, "SELECT name FROM migrations WHERE name=?", name)).length
    )
      return;
    for (const sql of (await readFile("migrations/" + name, "utf8")).split(";"))
      if (sql.trim()) await run(db, sql);
    await run(db, "INSERT INTO migrations VALUES(?)", name);
  });
}
await pool.end();
