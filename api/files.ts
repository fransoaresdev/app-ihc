import { mkdir, writeFile, readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { check, field, rows, type DB } from "./db.ts";
import type { Context } from "./app.ts";
const root = () => process.env.STORAGE || "private";
export function attachment({ r }: Context) {
  const name = field(r.query.name);
  check(
    !/[\\/:*?"<>|\x00-\x1f]/u.test(name) && name !== "." && name !== "..",
    400,
    "Nome inválido.",
  );
  check(Buffer.isBuffer(r.body) && r.body.length, 400, "Anexe um arquivo.");
  return { name, data: r.body as Buffer };
}
export async function save(data: Buffer) {
  await mkdir(root(), { recursive: true });
  const key = randomUUID();
  await writeFile(join(root(), key), data, { flag: "wx", mode: 0o600 });
  return key;
}
export async function download(
  db: DB,
  id: number,
  key: string,
  student: number | null,
) {
  const [file] = await rows(
    db,
    `SELECT storageKey FROM materials WHERE classId=? AND storageKey=?
 UNION ALL SELECT v.storageKey FROM versions v JOIN submissions s ON s.id=v.submission JOIN activities a ON a.id=s.activity
 WHERE a.classId=? AND v.storageKey=? AND (? IS NULL OR student=?)`,
    id,
    key,
    id,
    key,
    student,
    student,
  );
  check(file);
  return readFile(join(root(), file.storageKey));
}
