// Servidor HTTP estático local (zero dependências) para pré-visualização do protótipo APP-IHC
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

export function createPrototypeServer() {
  return createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
      const rel = reqUrl.pathname === "/" ? "/index.html" : reqUrl.pathname;
      const safeRel = normalize(rel).replace(/^(\.\.(\/|\\|$))+/, "");
      const targetPath = join(__dirname, safeRel);

      const content = await readFile(targetPath);
      const mime = MIME_TYPES[extname(targetPath).toLowerCase()] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": mime, "Cache-Control": "no-store" });
      res.end(content);
    } catch {
      const indexHtml = await readFile(join(__dirname, "index.html"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(indexHtml);
    }
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const PORT = Number(process.env.PORT || 4173);
  const HOST = process.env.HOST || "127.0.0.1";
  const server = createPrototypeServer();
  server.listen(PORT, HOST, () => {
    console.log(`Protótipo APP-IHC disponível em http://${HOST}:${PORT}`);
  });
}
