import express from "express";
import { tx, check, rows, run, type DB } from "./db.ts";
import {
  apply,
  review,
  classes,
  activeNoticeClasses,
  login,
  identify,
  hash,
  type User,
} from "./access.ts";
import { academic } from "./academic.ts";
import {
  checkMailConfigured,
  emailAddress,
  pendingRegistrations,
  recover,
  register,
  resetPassword,
  reviewRegistration,
} from "./accounts.ts";
export const app = express();
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.use(express.json({ limit: "32kb" }));
app.post("/login", async (req, res) => {
  res.json(await tx((db) => login(db, req.body?.email, req.body?.password)));
});
app.post("/registrations", async (req, res) => {
  await tx((db) => register(db, req.body));
  res.status(201).json({});
});
const recoveryRequests = new Set<string>();
app.post("/password/recovery", (req, res) => {
  const email = emailAddress(req.body?.email);
  checkMailConfigured();
  if (!recoveryRequests.has(email)) {
    check(recoveryRequests.size < 32, 429, "Aguarde e tente novamente.");
    recoveryRequests.add(email);
    void tx((db) => recover(db, email))
      .catch(() => console.error("Falha ao processar recuperação de senha."))
      .finally(() => recoveryRequests.delete(email));
  }
  res.status(202).json({});
});
app.post("/password/reset", async (req, res) => {
  await tx((db) => resetPassword(db, req.body));
  res.json({});
});
export type Context = { db: DB; u: User; r: express.Request; id: number };
type Handler = (ctx: Context) => Promise<unknown>;
function route(method: "get" | "post", path: string, fn: Handler) {
  app[method](path, async (r, res) => {
    const token = r.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
    check(token, 401, "Entre novamente.");
    const result = await tx(async (db) => {
      const u = await identify(db, token);
      const id = Number(r.params.id || 0);
      check(Number.isSafeInteger(id), 400);
      return fn({ db, u, r, id });
    });
    if (Buffer.isBuffer(result))
      res.type("application/octet-stream").send(result);
    else res.json(result ?? {});
  });
}
route("post", "/logout", async ({ db, r }) => {
  await run(
    db,
    "DELETE FROM sessions WHERE token=?",
    hash(r.headers.authorization!.slice(7)),
  );
});
route("get", "/classes", ({ db, u, r }) =>
  r.query.notices === "1" ? activeNoticeClasses(db, u) : classes(db, u),
);
route("post", "/classes/:id/request", ({ db, u, id }) => apply(db, u, id));
route("get", "/requests", async ({ db, u }) => {
  check(u.role === "admin");
  return rows(
    db,
    "SELECT r.id,c.subject,c.section,c.semester,name,email FROM requests r JOIN classes c ON c.id=r.classId JOIN users ON users.id=r.student WHERE status='Pendente' AND closed=0",
  );
});
route("post", "/requests/:id", ({ db, u, id, r }) =>
  review(db, u, id, r.body?.status),
);
route("get", "/registrations", async ({ db, u }) => {
  check(u.role === "admin");
  return pendingRegistrations(db);
});
route("post", "/registrations/:id", async ({ db, u, id, r }) => {
  check(u.role === "admin");
  await reviewRegistration(db, id, u.id, r.body?.decision);
});
app.use(express.raw({ type: "application/octet-stream", limit: "15mb" }));
route("get", "/classes/:id/:resource", academic);
route("post", "/classes/:id/:resource", academic);
const errors: express.ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err.code === "ER_DUP_ENTRY" ? 409 : err.status || 500;
  void _next;
  if (status >= 500) console.error(err);
  res.status(status).json({
    error:
      err.code === "ER_DUP_ENTRY"
        ? "Registro já existente."
        : status === 413
          ? "Limite de 15 MB."
          : status >= 500
            ? "Falha interna. Tente novamente."
            : err.message,
  });
};
app.use(errors);
