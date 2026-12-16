import {
  randomBytes,
  createHash,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { check, rows, run, field, type DB } from "./db.ts";
export type User = { id: number; role: string; name: string };
export const hash = (s: string | Buffer) =>
  createHash("sha256").update(s).digest("hex");
export function password(s: string, salt = randomBytes(16).toString("hex")) {
  return salt + scryptSync(s, salt, 48).toString("hex");
}
export async function login(db: DB, email: string, secret: string) {
  const [u] = await rows(
    db,
    "SELECT * FROM users WHERE email=? FOR UPDATE",
    field(email, 190),
  );
  const p = password(field(secret, 256), u?.password.slice(0, 32));
  check(
    u && timingSafeEqual(Buffer.from(u.password), Buffer.from(p)),
    401,
    "E-mail ou senha inválidos.",
  );
  const token = randomBytes(32).toString("hex");
  await run(
    db,
    "INSERT INTO sessions VALUES(?,?,UTC_TIMESTAMP()+INTERVAL 7 DAY)",
    hash(token),
    u.id,
  );
  return { token, id: u.id, name: u.name, role: u.role };
}
export async function identify(db: DB, token: string): Promise<User> {
  const [u] = await rows(
    db,
    "SELECT id,name,role FROM sessions JOIN users ON userId=id WHERE token=? AND expires>UTC_TIMESTAMP()",
    hash(token),
  );
  check(u, 401, "Entre novamente.");
  return { id: u.id, name: u.name, role: u.role };
}
export async function classes(db: DB, u: User) {
  return rows(
    db,
    `SELECT c.*, (teacher=? OR m.student IS NOT NULL) AS linked,
 (SELECT status FROM requests WHERE student=? AND classId=c.id ORDER BY id DESC LIMIT 1) AS status
 FROM classes c LEFT JOIN members m ON m.classId=c.id AND m.student=?
 WHERE ?='student' OR teacher=? ORDER BY closed,semester DESC`,
    u.id,
    u.id,
    u.id,
    u.role,
    u.id,
  );
}
export function activeNoticeClasses(db: DB, u: User) {
  return rows(
    db,
    `SELECT c.*, 1 AS linked, COUNT(n.id) AS noticeCount,
      COUNT(n.id)-COUNT(nr.noticeId) AS unreadCount
    FROM classes c
    LEFT JOIN members m ON m.classId=c.id AND m.student=?
    LEFT JOIN notices n ON n.classId=c.id
    LEFT JOIN notice_reads nr ON nr.noticeId=n.id AND nr.userId=?
    WHERE c.closed=0 AND ((?='student' AND m.student IS NOT NULL) OR (?='teacher' AND c.teacher=?))
    GROUP BY c.id ORDER BY c.semester DESC,c.id`,
    u.id,
    u.id,
    u.role,
    u.role,
    u.id,
  );
}
export async function scope(
  db: DB,
  u: User,
  id: number,
  write = false,
  request = false,
) {
  const [c] = await rows(
    db,
    "SELECT * FROM classes WHERE id=?" + (write ? " FOR UPDATE" : ""),
    id,
  );
  check(c);
  if (write) check(!c.closed, 409, "Turma encerrada.");
  if (!request)
    check(
      u.role === "teacher"
        ? c.teacher === u.id
        : u.role === "student" &&
            (
              await rows(
                db,
                "SELECT student FROM members WHERE classId=? AND student=?",
                id,
                u.id,
              )
            ).length,
    );
  return c;
}
export async function apply(db: DB, u: User, id: number) {
  check(u.role === "student");
  await scope(db, u, id, true, true);
  check(
    !(
      await rows(
        db,
        "SELECT student FROM members WHERE classId=? AND student=?",
        id,
        u.id,
      )
    ).length,
    409,
    "Já vinculado.",
  );
  await run(db, "INSERT INTO requests(classId,student) VALUES(?,?)", id, u.id);
}
export async function review(db: DB, u: User, id: number, status: string) {
  check(u.role === "admin");
  check(["Aprovado", "Recusado"].includes(status), 400);
  const [r] = await rows(
    db,
    "SELECT * FROM requests WHERE id=? AND status='Pendente' FOR UPDATE",
    id,
  );
  check(r, 409, "Solicitação indisponível.");
  await scope(db, u, r.classId, true, true);
  await run(
    db,
    "UPDATE requests SET status=?, reviewer=?, decided=UTC_TIMESTAMP(3) WHERE id=?",
    status,
    u.id,
    id,
  );
  if (status === "Aprovado")
    await run(db, "INSERT INTO members VALUES(?,?)", r.classId, r.student);
}
