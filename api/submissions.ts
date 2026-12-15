import { check, field, rows, run } from "./db.ts";
import type { Context } from "./app.ts";
import { hash } from "./access.ts";
import { attachment, save } from "./files.ts";
export async function history({ db, id, u }: Context) {
  return rows(
    db,
    `SELECT a.id AS activity,a.title,a.cancelled,u.name,u.email,v.filename,v.storageKey,v.received,v.storageKey=s.valid AS currentVersion
 FROM versions v JOIN submissions s ON s.id=v.submission JOIN users u ON u.id=s.student JOIN activities a ON a.id=s.activity
 WHERE a.classId=? AND (?='teacher' OR s.student=?) ORDER BY received DESC`,
    id,
    u.role,
    u.id,
  );
}
export async function submit(ctx: Context, activity: number) {
  const { db, r, u } = ctx;
  check(u.role === "student");
  const key = field(r.get("Idempotency-Key"), 36);
  check(/^[a-f0-9-]{36}$/i.test(key), 400, "Chave inválida.");
  const { name, data } = attachment(ctx);
  const digest = hash(data);
  await run(
    db,
    "INSERT INTO submissions(activity,student) VALUES(?,?) ON DUPLICATE KEY UPDATE id=id",
    activity,
    u.id,
  );
  const [s] = await rows(
    db,
    "SELECT id FROM submissions WHERE activity=? AND student=? FOR UPDATE",
    activity,
    u.id,
  );
  const receipt = async () =>
    (
      await rows(
        db,
        "SELECT filename,received,storageKey,digest FROM versions WHERE submission=? AND requestId=?",
        s.id,
        key,
      )
    )[0];
  const previous = await receipt();
  if (previous) {
    check(
      previous.digest === digest && previous.filename === name,
      409,
      "Envio diferente para a mesma chave.",
    );
    return previous;
  }
  const open = async () =>
    check(
      (
        await rows(
          db,
          "SELECT id FROM activities WHERE id=? AND cancelled=0 AND deadline>=UTC_TIMESTAMP(3) FOR UPDATE",
          activity,
        )
      ).length,
      409,
      "Atividade cancelada ou prazo encerrado.",
    );
  await open();
  const storage = await save(data);
  await open();
  await run(
    db,
    "INSERT INTO versions VALUES(?,?,?,UTC_TIMESTAMP(3),?,?)",
    storage,
    s.id,
    name,
    key,
    digest,
  );
  check(
    (
      await rows(
        db,
        "SELECT id FROM activities JOIN versions ON storageKey=? WHERE id=? AND received<=deadline",
        storage,
        activity,
      )
    ).length,
    409,
    "Prazo encerrado.",
  );
  await run(db, "UPDATE submissions SET valid=? WHERE id=?", storage, s.id);
  return receipt();
}
