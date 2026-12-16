import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { app } from "./app.ts";
import { pool } from "./db.ts";

test("Integração com MySQL em banco exclusivo de teste", async (t) => {
  assert.equal(process.env.NODE_ENV, "test");
  assert.match(
    new URL(process.env.DATABASE_URL!).pathname,
    /^\/ihc_test(?:_\d+)?$/,
  );
  const server = app.listen(0, "127.0.0.1");
  t.after(async () => {
    server.close();
    await pool.end();
  });
  await once(server, "listening");
  const address = server.address();
  assert(address && typeof address !== "string");
  const port = address.port;
  async function call(
    token: string,
    path: string,
    data?: object | string,
    status = 200,
    key: string = randomUUID(),
  ) {
    const raw = typeof data === "string";
    const res = await fetch("http://127.0.0.1:" + port + path, {
      method: data ? "POST" : "GET",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": raw ? "application/octet-stream" : "application/json",
        "Idempotency-Key": key,
      },
      body: raw ? data : JSON.stringify(data),
    });
    const value = res.headers.get("content-type")?.includes("json")
      ? await res.json()
      : await res.text();
    assert.equal(res.status, status, path + JSON.stringify(value));
    return value;
  }
  const [s, p, a, v, c] = await Promise.all(
    ["aluno", "professor", "admin", "visitante", "colega"].map(
      async (name) =>
        (
          await call("", "/login", {
            email: name + "@example.org",
            password: process.env.DEMO_PASSWORD,
          })
        ).token,
    ),
  );
  await t.test(
    "Cadastro exige aprovação e a redefinição invalida código e sessões",
    async (accountTest) => {
      const email = "novo@example.org";
      const body = { name: "Nova Pessoa", email, enrollment: "20260001" };
      const previousFetch = globalThis.fetch;
      const key = process.env.RESEND_API_KEY;
      const sender = process.env.ACCOUNT_EMAIL_FROM;
      process.env.RESEND_API_KEY = "test";
      process.env.ACCOUNT_EMAIL_FROM = "test@example.org";
      let code = "";
      let mailOk = false;
      let received: (() => void) | undefined;
      accountTest.mock.method(
        globalThis,
        "fetch",
        (url: string, init?: RequestInit) => {
          if (url !== "https://api.resend.com/emails")
            return previousFetch(url, init);
          if (!mailOk)
            return Promise.resolve(new Response(null, { status: 503 }));
          const message = JSON.parse(String(init?.body));
          assert.deepEqual(message.to, [email]);
          code = message.text.match(/\b[A-F0-9]{32}\b/)?.[0] ?? "";
          received?.();
          return Promise.resolve(new Response(null, { status: 200 }));
        },
      );
      accountTest.after(() => {
        if (key === undefined) delete process.env.RESEND_API_KEY;
        else process.env.RESEND_API_KEY = key;
        if (sender === undefined) delete process.env.ACCOUNT_EMAIL_FROM;
        else process.env.ACCOUNT_EMAIL_FROM = sender;
      });
      await call("", "/registrations", { ...body, enrollment: "" }, 400);
      await call("", "/registrations", body, 201);
      await call("", "/registrations", body, 409);
      await call("", "/login", { email, password: "senha-exemplo" }, 401);
      await call(s, "/registrations", undefined, 403);
      const [entry] = await call(a, "/registrations");
      const path = "/registrations/" + entry.id;
      await call(p, path, { decision: "teacher" }, 403);
      await call(a, path, { decision: "admin" }, 400);
      await call(a, path, { decision: "student" }, 502);
      assert.equal((await call(a, "/registrations"))[0].id, entry.id);
      mailOk = true;
      await call(a, path, { decision: "student" });
      assert.deepEqual(await call(a, "/registrations"), []);
      assert.ok(code);
      const password = "senha-inicial-definida";
      await call("", "/password/reset", { email, code, password });
      await call("", "/password/reset", { email, code, password }, 400);
      const session = await call("", "/login", { email, password });
      assert.equal(session.role, "student");
      const sent = new Promise<void>((resolve) => {
        received = resolve;
      });
      await call("", "/password/recovery", { email }, 202);
      await sent;
      await call("", "/password/reset", {
        email,
        code,
        password: "nova-senha-definida",
      });
      await call(session.token, "/classes", undefined, 401);
      await call("", "/login", { email, password: "nova-senha-definida" });
    },
  );
  const base = "/classes/1/",
    upload = base + "submit?activity=1&name=prova.txt",
    file = base + "download?key=";
  await t.test("RN01 • decisão, vínculo, recusa, turma encerrada", async () => {
    await call(
      "",
      "/login",
      { email: "aluno@example.org", password: "errada" },
      401,
    );
    const classes = await call(s, "/classes");
    assert.equal(classes.find((x: { id: number }) => x.id === 3).closed, 1);
    const [prior] = await call(s, "/classes/3/materials");
    assert.match(
      await call(s, "/classes/3/download?key=" + prior.storageKey),
      /interfaces/,
    );
    await call("", base + "materials", undefined, 401);
    await call(s, "/classes/2/materials", undefined, 403);
    await call(s, "/classes/2/request", {});
    await call(s, "/classes/2/request", {}, 409);
    await call(s, "/classes/2/materials", undefined, 403);
    const [request] = await call(a, "/requests");
    await call(p, "/requests/" + request.id, { status: "Aprovado" }, 403);
    await call(a, "/requests/" + request.id, { status: "Aprovado" });
    await call(a, "/requests/" + request.id, { status: "Recusado" }, 409);
    await call(s, "/classes/2/materials");
    await call(c, "/classes/2/request", {});
    await call(a, "/requests/" + (await call(a, "/requests"))[0].id, {
      status: "Recusado",
    });
    await call(c, "/classes/2/materials", undefined, 403);
    assert.equal(
      (await call(c, "/classes")).find((x: { id: number }) => x.id === 2)
        .status,
      "Recusado",
    );
    await call(s, "/classes/3/history");
    await call(p, "/classes/3/activities", {}, 409);
  });
  await t.test("RN08 • grupo e atividade", async () => {
    const path = base + "messages?activity=1&team=Azul";
    await call(s, path, { body: "Olá" });
    const [first] = await call(c, path);
    assert.equal(first.body, "Olá");
    await call(p, path, { body: "Resposta", parent: first.id });
    assert.equal((await call(s, path))[1].parent, first.id);
    await call(
      s,
      base + "messages?activity=1",
      { body: "fora", parent: first.id },
      403,
    );
    await call(p, path);
    await call(v, path, undefined, 403);
    await call(v, path, { body: "teste" }, 403);
    await call(p, path.replace("Azul", "Verde"), undefined, 403);
    assert.deepEqual(await call(s, base + "messages?activity=1"), []);
    await call(s, "/classes/2/messages?activity=1", undefined, 403);
  });
  await t.test("Material privado, busca e avisos por turma", async () => {
    const path = base + "materials?name=a.txt&title=Leitura";
    await call(s, path, "teste", 403);
    await call(p, path, "texto");
    const [m] = await call(s, base + "materials?q=leit");
    assert.equal(await call(s, file + m.storageKey), "texto");
    assert.deepEqual(await call(s, "/classes/2/materials?q=leit"), []);
    await call(s, "/classes/2/download?key=" + m.storageKey, undefined, 403);
    const [notice] = await call(s, base + "notices");
    assert.equal(notice.material, m.id);
    assert.equal(notice.isRead, 0);
    assert.deepEqual(await call(s, "/classes/2/notices"), []);
    const summary = "/classes?notices=1";
    const counts = async (token: string) =>
      (await call(token, summary)).map(
        (item: { id: number; noticeCount: number; unreadCount: number }) => [
          item.id,
          item.noticeCount,
          item.unreadCount,
        ],
      );
    assert.deepEqual(await counts(s), [
      [1, 1, 1],
      [2, 0, 0],
    ]);
    assert.deepEqual(await counts(v), [[1, 1, 1]]);
    assert.deepEqual(await counts(a), []);
    await call(s, "/classes/2/notices", { noticeId: notice.id }, 404);
    await call(v, "/classes/2/notices", { noticeId: notice.id }, 403);
    await call(s, base + "notices", { noticeId: notice.id });
    await call(s, base + "notices", { noticeId: notice.id });
    assert.deepEqual(await counts(s), [
      [1, 1, 0],
      [2, 0, 0],
    ]);
    assert.deepEqual(await counts(v), [[1, 1, 1]]);
    assert.equal((await call(s, base + "notices"))[0].isRead, 1);
  });
  await t.test(
    "RN06 • concorrência, repetição, falha e conferência",
    async () => {
      const key = randomUUID();
      const [one, two] = await Promise.all(
        [1, 2].map(() => call(s, upload, "v1", 200, key)),
      );
      assert.equal(one.storageKey, two.storageKey);
      await call(s, upload, "outro", 409, key);
      const second = await call(s, upload, "v2");
      const dir = process.env.STORAGE || "private";

      try {
        process.env.STORAGE = dir + "/" + second.storageKey;
        await call(s, upload, "v3", 500);
      } finally {
        process.env.STORAGE = dir;
      }
      const [old] = await pool.query("SELECT valid FROM submissions");
      assert.equal(JSON.parse(JSON.stringify(old))[0].valid, second.storageKey);
      const versions = await call(p, base + "history");
      assert.equal(versions.length, 2);
      assert.equal(
        versions.find((x: { currentVersion: number }) => x.currentVersion)
          .storageKey,
        second.storageKey,
      );
      assert.equal(await call(p, file + second.storageKey), "v2");
      await call(c, file + second.storageKey, undefined, 403);
      assert.deepEqual(await call(c, base + "history"), []);
    },
  );
  await t.test("RN05 • prazo e substituição", async () => {
    await call(s, upload.replace("activity=1", "activity=2"), "late", 409);
    const { id } = await call(p, base + "activities", {
      original: 1,
      title: "Nova",
      details: "Revisão",
      deadline: new Date(Date.now() + 86400000),
    });
    await call(s, upload, "late", 409);
    await call(s, upload.replace("activity=1", "activity=" + id), "nova");
    assert.equal((await call(s, base + "history")).length, 3);
    assert.equal((await call(s, base + "activities")).length, 3);
    assert.equal((await call(s, base + "notices"))[0].activity, id);
  });
});
