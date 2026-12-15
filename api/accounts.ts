import { randomBytes } from "node:crypto";
import { check, field, rows, run, type DB } from "./db.ts";
import { hash, password } from "./access.ts";

export function emailAddress(input: unknown) {
  const email = field(input, 190).toLowerCase();
  check(
    /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email),
    400,
    "Informe um e-mail válido.",
  );
  return email;
}

export function checkMailConfigured() {
  check(
    process.env.RESEND_API_KEY && process.env.ACCOUNT_EMAIL_FROM,
    503,
    "Envio de e-mail indisponível.",
  );
}

async function sendEmail(to: string, subject: string, text: string) {
  checkMailConfigured();
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.RESEND_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.ACCOUNT_EMAIL_FROM,
      to: [to],
      subject,
      text,
    }),
    signal: AbortSignal.timeout(8000),
  });
  check(response.ok, 502, "Não foi possível enviar o e-mail.");
}

export async function register(
  db: DB,
  body: Record<string, unknown> | undefined,
) {
  const name = field(body?.name, 90);
  const email = emailAddress(body?.email);
  const enrollment = field(body?.enrollment, 60).toUpperCase();
  check(
    !(await rows(db, "SELECT id FROM users WHERE email=?", email)).length,
    409,
    "Cadastro já existente.",
  );
  await run(
    db,
    "INSERT INTO registrations(name,email,enrollment) VALUES(?,?,?)",
    name,
    email,
    enrollment,
  );
}

export function pendingRegistrations(db: DB) {
  return rows(
    db,
    "SELECT id,name,email,enrollment FROM registrations WHERE reviewer IS NULL ORDER BY id",
  );
}

export async function reviewRegistration(
  db: DB,
  registration: number,
  reviewer: number,
  decision: unknown,
) {
  check(
    decision === "student" || decision === "teacher" || decision === "refuse",
    400,
  );
  const [entry] = await rows(
    db,
    "SELECT * FROM registrations WHERE id=? AND reviewer IS NULL FOR UPDATE",
    registration,
  );
  check(entry, 409, "Cadastro indisponível.");
  if (decision === "refuse") {
    await run(
      db,
      "UPDATE registrations SET refused=TRUE,reviewer=? WHERE id=?",
      reviewer,
      registration,
    );
    return;
  }
  const userId = await run(
    db,
    "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
    entry.name,
    entry.email,
    password(randomBytes(32).toString("hex")),
    decision,
  );
  await issueCode(db, userId, entry.email, true);
  await run(
    db,
    "UPDATE registrations SET userId=?,reviewer=? WHERE id=?",
    userId,
    reviewer,
    registration,
  );
}

async function issueCode(
  db: DB,
  userId: number,
  email: string,
  initial = false,
) {
  const code = randomBytes(16).toString("hex").toUpperCase();
  await run(db, "DELETE FROM password_codes WHERE userId=?", userId);
  await run(
    db,
    `INSERT INTO password_codes VALUES(?,?,UTC_TIMESTAMP(),UTC_TIMESTAMP()+INTERVAL ${initial ? 1440 : 30} MINUTE)`,
    userId,
    hash(code),
  );
  await sendEmail(
    email,
    initial ? "APP-IHC · Cadastro aprovado" : "APP-IHC · Recuperação de senha",
    initial
      ? "Seu cadastro foi aprovado. Sua senha inicial de uso único é " +
          code +
          ". No APP-IHC, abra Esqueceu a senha e use Já tenho um código para definir sua senha em até 24 horas."
      : "Seu código de recuperação é " +
          code +
          ". Use-o no APP-IHC para definir uma nova senha em até 30 minutos.",
  );
}

export async function recover(db: DB, email: string) {
  const [user] = await rows(
    db,
    "SELECT id,email FROM users WHERE email=? FOR UPDATE",
    email,
  );
  if (!user) return;
  const recent = await rows(
    db,
    "SELECT userId FROM password_codes WHERE userId=? AND issued>UTC_TIMESTAMP()-INTERVAL 2 MINUTE",
    user.id,
  );
  if (!recent.length) await issueCode(db, user.id, user.email);
}

export async function resetPassword(
  db: DB,
  body: Record<string, unknown> | undefined,
) {
  const email = emailAddress(body?.email);
  const code = field(body?.code, 32).toUpperCase();
  const secret = body?.password;
  check(
    typeof secret === "string" &&
      secret === secret.trim() &&
      secret.length >= 12 &&
      secret.length <= 256,
    400,
    "Use de 12 a 256 caracteres, sem espaços nas extremidades.",
  );
  const [user] = await rows(
    db,
    "SELECT id FROM users WHERE email=? FOR UPDATE",
    email,
  );
  const [valid] = user
    ? await rows(
        db,
        "SELECT userId FROM password_codes WHERE userId=? AND digest=? AND expires>UTC_TIMESTAMP()",
        user.id,
        hash(code),
      )
    : [];
  check(valid, 400, "Código inválido ou expirado.");
  await run(
    db,
    "UPDATE users SET password=? WHERE id=?",
    password(secret),
    user.id,
  );
  await run(db, "DELETE FROM password_codes WHERE userId=?", user.id);
  await run(db, "DELETE FROM sessions WHERE userId=?", user.id);
}
