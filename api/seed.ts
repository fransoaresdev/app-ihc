import { pool, tx, run, check } from "./db.ts";
import { save } from "./files.ts";
import { password } from "./access.ts";
const secret = process.env.DEMO_PASSWORD;
check(
  secret &&
    secret.trim() === secret &&
    secret.length >= 8 && secret.length <= 256 &&
    ["development", "test"].includes(process.env.NODE_ENV || ""),
  400,
  "Configure uma senha fictícia com 8 a 256 caracteres em desenvolvimento ou teste.",
);
await tx(async (db) => {
  for (const [i, name] of [
    "aluno",
    "professor",
    "admin",
    "colega",
    "visitante",
  ].entries())
    await run(
      db,
      "INSERT INTO users VALUES(?,?,?,?,?)",
      i + 1,
      name,
      name + "@example.org",
      password(secret),
      ["student", "teacher", "admin"][i] || "student",
    );
  await run(
    db,
    `INSERT INTO classes VALUES (1,'Interação Humano-Computador','A','2026.2',2,0),(2,'Engenharia de Software','B','2026.2',2,0),(3,'Interação Humano-Computador','B','2026.1',2,1)`,
  );
  const storage = await save(
    Buffer.from(
      "Avaliação de interfaces\nEscolha o site que será avaliado. Registre as falhas encontradas.",
    ),
  );
  await run(
    db,
    "INSERT INTO materials(classId,title,filename,storageKey) VALUES(3,'Guia de análise heurística','guia.txt',?)",
    storage,
  );
  await run(db, "INSERT INTO members VALUES(1,1),(1,4),(1,5),(3,1)");
  await run(
    db,
    "INSERT INTO teams VALUES(1,'Azul',1),(1,'Azul',2),(1,'Azul',4),(1,'Verde',5)",
  );
  await run(
    db,
    "INSERT INTO activities(classId,title,details,deadline) VALUES(1,'Análise heurística','Envie a análise do seu grupo.',UTC_TIMESTAMP()+INTERVAL 7 DAY),(1,'Pré-teste','Encerrado',UTC_TIMESTAMP()-INTERVAL 1 DAY)",
  );
});
await pool.end();
