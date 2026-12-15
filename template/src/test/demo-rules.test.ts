import { describe, expect, it } from "vitest";
import { applyDeliveryAttempt, canSubmitActivity } from "@/lib/demo-rules";
import type { Entrega } from "@/lib/demo-data";

const previous: Entrega = {
  id: "entrega-mariana",
  atividadeId: "analise-heuristica",
  aluno: "Mariana Costa",
  arquivo: "versao-1.pdf",
  recebidoEm: "17/12/2026 às 14h32",
  versao: 1,
};

const next: Entrega = { ...previous, arquivo: "versao-2.pdf", versao: 2 };

describe("Regras de entrega do APP-IHC", () => {
  it("mantém a versão anterior quando o reenvio falha", () => {
    expect(applyDeliveryAttempt([previous], next, true)).toEqual([previous]);
  });

  it("substitui a versão válida somente quando o reenvio é confirmado", () => {
    expect(applyDeliveryAttempt([previous], next, false)).toEqual([next]);
  });

  it("bloqueia envio em turma encerrada ou atividade cancelada", () => {
    expect(canSubmitActivity("Encerrada", "Aberta")).toBe(false);
    expect(canSubmitActivity("Em andamento", "Cancelada")).toBe(false);
    expect(canSubmitActivity("Em andamento", "Aberta")).toBe(true);
  });
});
