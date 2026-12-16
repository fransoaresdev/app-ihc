import type { Context } from "./app.ts";
import { check, field, rows, run } from "./db.ts";
import { scope } from "./access.ts";
import { history, submit } from "./submissions.ts";
import { messages } from "./interactions.ts";
import { attachment, save, download } from "./files.ts";
export async function academic(ctx: Context) {
  const { db, u, r, id } = ctx;
  const post = r.method === "POST",
    resource = r.params.resource;
  const course = await scope(db, u, id, post);
  const teacher = u.role === "teacher";
  const notify = async (
    body: string,
    activity: number | null,
    material: number | null,
  ) => {
    await run(
      db,
      "INSERT INTO notices(classId,body,created,activity,material) VALUES(?,?,UTC_TIMESTAMP(3),?,?)",
      id,
      body,
      activity,
      material,
    );
  };
  if (!post) {
    switch (resource) {
      case "materials":
        return rows(
          db,
          "SELECT * FROM materials WHERE classId=? AND (LOCATE(?,title)>0 OR LOCATE(?,filename)>0) ORDER BY id DESC",
          id,
          String(r.query.q ?? ""),
          String(r.query.q ?? ""),
        );
      case "activities":
        return rows(
          db,
          "SELECT *,deadline>=UTC_TIMESTAMP(3) AND cancelled=0 AS active FROM activities WHERE classId=? ORDER BY deadline",
          id,
        );
      case "history":
        return history(ctx);
      case "teams":
        return rows(
          db,
          "SELECT team FROM teams WHERE classId=? AND userId=?",
          id,
          u.id,
        );
      case "notices":
        return rows(
          db,
          `SELECT n.*, (nr.noticeId IS NOT NULL) AS isRead FROM notices n
           LEFT JOIN notice_reads nr ON nr.noticeId=n.id AND nr.userId=?
           WHERE n.classId=? ORDER BY n.id DESC`,
          u.id,
          id,
        );
      case "download":
        return download(db, id, field(r.query.key, 36), teacher ? null : u.id);
    }
  }
  if (post && resource === "notices") {
    const noticeId = r.body?.noticeId;
    check(
      Number.isSafeInteger(noticeId) && noticeId > 0,
      400,
      "Aviso inválido.",
    );
    check(
      (
        await rows(
          db,
          "SELECT id FROM notices WHERE id=? AND classId=?",
          noticeId,
          id,
        )
      ).length,
      404,
      "Aviso indisponível.",
    );
    await run(
      db,
      "INSERT INTO notice_reads(noticeId,userId) VALUES(?,?) ON DUPLICATE KEY UPDATE noticeId=noticeId",
      noticeId,
      u.id,
    );
    return;
  }
  if (post && resource === "materials") {
    check(teacher);
    const title = field(r.query.title);
    const { name, data } = attachment(ctx);
    const materialId = await run(
      db,
      "INSERT INTO materials(classId,title,filename,storageKey) VALUES(?,?,?,?)",
      id,
      title,
      name,
      await save(data),
    );
    await notify("Novo material • " + title, null, materialId);
    return;
  }
  const activity = Number(r.query.activity);
  if (post && resource === "activities") {
    check(teacher);
    const title = field(r.body?.title),
      deadline = new Date(field(r.body?.deadline));
    check(
      Number.isFinite(deadline.getTime()) &&
        (await rows(db, "SELECT 1 WHERE ?>UTC_TIMESTAMP(3)", deadline)).length,
      400,
      "Informe um prazo futuro.",
    );
    const original = r.body?.original ?? null;
    if (original !== null) {
      check(
        Number.isSafeInteger(original) &&
          (
            await rows(
              db,
              "SELECT id FROM activities WHERE classId=? AND id=? AND cancelled=0 FOR UPDATE",
              id,
              original,
            )
          ).length,
        409,
        "Original indisponível.",
      );
      await run(db, "UPDATE activities SET cancelled=1 WHERE id=?", original);
    }
    const created = await run(
      db,
      "INSERT INTO activities(classId,title,details,deadline,original) VALUES(?,?,?,?,?)",
      id,
      title,
      field(r.body?.details, 4000),
      deadline,
      original,
    );
    await notify(
      (original
        ? "Atividade #" +
          original +
          " cancelada. Substituta facultativa para quem já entregou • "
        : "Nova atividade • ") + title,
      created,
      null,
    );
    return { id: created };
  }
  check(Number.isSafeInteger(activity), 400);
  const [a] = await rows(
    db,
    "SELECT * FROM activities WHERE classId=? AND id=?",
    id,
    activity,
  );
  check(a);
  if (resource === "messages") return messages(ctx, activity, post);
  if (post && resource === "submit")
    return { ...(await submit(ctx, activity)), activity: a.title, course };
  check(false, 404);
}
