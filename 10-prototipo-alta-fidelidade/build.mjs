// Empacotador leve sem dependências externas: gera app.bundle.js para funcionar via file:// e http://
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const MODULES = [
  "src/data.mjs",
  "src/rules.mjs",
  "src/store.mjs",
  "src/theme.mjs",
  "src/router.mjs",
  "src/icons.mjs",
  "src/ui.mjs",
  "src/views-common.mjs",
  "src/views-class.mjs",
  "src/views-collab-admin.mjs",
  "src/render.mjs",
  "src/app.mjs",
];

function stripImportsAndExports(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
    .replace(/^\s*export\s+(?=(async\s+)?function\b|const\b|let\b|class\b)/gm, "");
}

const parts = [
  "/* Arquivo gerado automaticamente por build.mjs — Protótipo navegável APP-IHC (UEMA) */",
  "(function () {",
  '  "use strict";',
];

for (const relPath of MODULES) {
  const fullPath = join(__dirname, relPath);
  const raw = readFileSync(fullPath, "utf8");
  parts.push(`\n  // --- ${relPath} ---`);
  parts.push(stripImportsAndExports(raw));
}

parts.push(`
  function boot() {
    var root = document.getElementById("app");
    if (root) {
      window.__APP_IHC__ = mountPrototypeApp(root, window);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
`);

const outPath = join(__dirname, "app.bundle.js");
writeFileSync(outPath, parts.join("\n"), "utf8");
console.log("Bundle gerado com sucesso em:", outPath);
