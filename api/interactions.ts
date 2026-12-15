import { check, field, rows, run } from "./db.ts";
import type { Context } from "./app.ts";
export async function messages(
  { db, u, r, id }: Context,
  activity: number,
  post: boolean,
) {
  const team = r.query.team === undefined ? null : field(r.query.team, 50);
  if (team)
    check(
      (
        await rows(
          db,
          "SELECT team FROM teams WHERE classId=? AND team=? AND userId=?",
          id,
          team,
          u.id,
        )
      ).length,
    );
  if (post) {
    const parent = r.body?.parent ?? null;
    if (parent !== null)
      check(
        Number.isSafeInteger(parent) &&
          (
            await rows(
              db,
              "SELECT id FROM messages WHERE id=? AND activity=? AND team <=> ? AND parent IS NULL",
              parent,
              activity,
              team,
            )
          ).length,
      );
    await run(
      db,
      "INSERT INTO messages(activity,team,author,body,sent,parent) VALUES(?,?,?,?,UTC_TIMESTAMP(3),?)",
      activity,
      team,
      u.id,
      field(r.body?.body, 2000),
      parent,
    );
    return;
  }
  return rows(
    db,
    "SELECT m.id,parent,name,body,sent FROM messages m JOIN users ON author=users.id WHERE activity=? AND team <=> ? ORDER BY m.id",
    activity,
    team,
  );
}
