// Regras acadêmicas e de domínio do protótipo APP-IHC

const STOP_WORDS = new Set(["de", "da", "do", "das", "dos", "em", "na", "no", "turma", "semestre"]);

export function normalizeSearch(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function formatClassLabel(turma, includeStatus = true) {
  if (!turma) return "";
  const base = `${turma.disciplina} · ${turma.turma} · ${turma.semestre}`;
  return includeStatus ? `${base} · ${turma.status}` : base;
}

export function matchesTurmaSearch(turma, rawQuery = "") {
  const normalizedQuery = normalizeSearch(rawQuery);
  if (!normalizedQuery) return true;

  const haystack = normalizeSearch(
    `${turma.disciplina} ${turma.turma} ${turma.semestre} ${turma.status} ${turma.professor}`,
  );
  if (haystack.includes(normalizedQuery)) return true;

  const tokens = normalizedQuery
    .split(/[\s·,;-]+/)
    .filter((token) => token && !STOP_WORDS.has(token));

  if (tokens.length === 0) {
    return normalizedQuery
      .split(/[\s·,;-]+/)
      .filter(Boolean)
      .every((token) => haystack.includes(token));
  }

  return tokens.every((token) => haystack.includes(token));
}

export function matchesMaterialSearch(material, turmaId, rawQuery = "") {
  if (material.turmaId !== turmaId) return false;
  const normalizedQuery = normalizeSearch(rawQuery);
  if (!normalizedQuery) return true;

  const haystack = normalizeSearch(`${material.titulo} ${material.arquivo} ${material.descricao}`);
  const tokens = normalizedQuery.split(/\s+/).filter((t) => t && !STOP_WORDS.has(t));
  if (tokens.length === 0) return haystack.includes(normalizedQuery);
  return tokens.every((token) => haystack.includes(token));
}

export function isTurmaAccessibleForUser(turma, user) {
  if (!turma || !user) return false;
  if (user.role === "professor") {
    return turma.professorId === user.id || turma.professor === user.name;
  }
  if (user.role === "aluno") {
    return turma.access === "liberada" || turma.access === "aprovada";
  }
  return false;
}

export function canSubmitActivity(turma, activity) {
  if (!turma || !activity) return false;
  return turma.status === "Em andamento" && activity.status === "Aberta";
}

export function getSubmissionBlockReason(turma, activity) {
  if (!turma || !activity) return "Atividade indisponível.";
  if (turma.status === "Encerrada") {
    return "Turma encerrada (modo de consulta): novos envios estão bloqueados.";
  }
  if (activity.status === "Cancelada") {
    return "Atividade cancelada pelo professor: novos envios na atividade original estão bloqueados.";
  }
  if (activity.status !== "Aberta") {
    return "Prazo encerrado: não é mais possível enviar ou reenviar arquivos nesta atividade.";
  }
  return "";
}

export function applyConfirmedSubmission(deliveries, input, shouldFail = false) {
  const existing = deliveries.find(
    (item) => item.atividadeId === input.atividadeId && item.alunoId === input.alunoId,
  );

  if (shouldFail) {
    return {
      ok: false,
      preserved: existing ?? null,
      delivery: null,
      deliveries,
    };
  }

  const nextVersion = (existing?.versao ?? 0) + 1;
  const delivery = {
    id: existing?.id ?? `entrega-${input.alunoId}-${input.atividadeId}`,
    atividadeId: input.atividadeId,
    alunoId: input.alunoId,
    aluno: input.aluno,
    arquivo: input.arquivo,
    tamanho: input.tamanho || "1,7 MB",
    recebidoEm: input.recebidoEm,
    versao: nextVersion,
  };

  const nextDeliveries = existing
    ? deliveries.map((item) => (item.id === existing.id ? delivery : item))
    : [...deliveries, delivery];

  return {
    ok: true,
    preserved: existing ?? null,
    delivery,
    deliveries: nextDeliveries,
  };
}

export function canAccessContribution(contribution, user, turmaId) {
  if (!contribution || !user) return false;
  if (turmaId && contribution.turmaId !== turmaId) return false;
  return contribution.membros.includes(user.name);
}

export function resolveMaterialOfflineView(material, userId, offline) {
  const saved = Boolean(userId && material.savedBy.includes(userId));
  if (offline && !saved) {
    return { mode: "unavailable", saved: false };
  }
  if (offline && saved) {
    return { mode: "offline-copy", saved: true };
  }
  return { mode: "online", saved };
}

export function applyAdminRequestDecision(turmas, requests, requestId, decision, meta = {}) {
  const target = requests.find((item) => item.id === requestId);
  if (!target) return { turmas, requests, updated: null };

  const updatedRequest = {
    ...target,
    status: decision,
    decididaEm: meta.decididaEm || "",
    decididaPor: meta.decididaPor || "Administração Acadêmica",
  };

  const nextRequests = requests.map((item) => (item.id === requestId ? updatedRequest : item));

  // Atualiza o acesso da turma apenas para a aluna de demonstração e apenas na turma solicitada
  const nextTurmas =
    target.solicitanteId === "mariana"
      ? turmas.map((turma) => {
          if (turma.id !== target.turmaId) return turma;
          const nextAccess =
            decision === "Aprovada"
              ? "aprovada"
              : decision === "Recusada"
                ? "recusada"
                : "pendente";
          return { ...turma, access: nextAccess };
        })
      : turmas;

  return {
    turmas: nextTurmas,
    requests: nextRequests,
    updated: updatedRequest,
  };
}
