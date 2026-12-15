import { colors } from "./theme.ts";
import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdtemp,
  readFile,
  writeFile,
  access,
  readdir,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, sep } from "node:path";
import { readIndex } from "./offline.ts";
test("RF10 • leitura local sem API e aviso sobre cópia ausente", async () => {
  const dir = (await mkdtemp(join(tmpdir(), "ihc-"))) + sep;
  const fs = {
    readDirectoryAsync: readdir,
    readAsStringAsync: (path) => readFile(path, "utf8"),
    getInfoAsync: async (path) => ({
      exists: await access(path).then(
        () => true,
        () => false,
      ),
    }),
  };
  const course = "IHC · Turma A · 2026.2";
  const item = {
    course,
    title: "Resumo",
    filename: "guia.txt",
    path: "local.txt",
  };
  await writeFile(dir + "1.meta", JSON.stringify(item));
  assert.equal((await readIndex(dir, fs))[0].missing, true);
  await writeFile(dir + item.path, "Análise de interfaces");
  const [saved] = await readIndex(dir, fs);
  assert.equal(saved.course, course);
  assert.equal(saved.missing, false);
  assert.equal(
    await fs.readAsStringAsync(dir + saved.path),
    "Análise de interfaces",
  );
});
test("RNF03 • contraste da paleta", () => {
  function luminance(hex) {
    const values = hex
      .match(/../g)
      .map((s) => parseInt(s, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
  }
  for (const [a, b] of [
    [colors.primaryForeground, colors.primary],
    [colors.onHeader, colors.header],
    [colors.primarySoft, colors.primary],
    [colors.primaryStrong, colors.secondary],
    [colors.primaryStrong, colors.accent],
    [colors.background, colors.foreground],
    [colors.background, colors.mutedForeground],
    [colors.classCard, colors.mutedForeground],
    [colors.muted, colors.mutedForeground],
    [colors.successSoft, colors.success],
    [colors.warningSoft, colors.warning],
    [colors.infoSoft, colors.info],
    [colors.destructiveSoft, colors.destructive],
    [colors.destructiveForeground, colors.destructive],
  ]) {
    const first = luminance(a.slice(1));
    const second = luminance(b.slice(1));
    const ratio =
      (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    assert.ok(ratio >= 4.5, a + " / " + b + " " + ratio);
  }
});
