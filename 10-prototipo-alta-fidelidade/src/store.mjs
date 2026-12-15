import { createInitialState, demoAccounts } from "./data.mjs";
import {
  applyAdminRequestDecision,
  applyConfirmedSubmission,
  canAccessContribution,
  canSubmitActivity,
  isTurmaAccessibleForUser,
} from "./rules.mjs";

export function formatEventTime(date = new Date()) {
  const dayPart = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .format(date)
    .replace(":", "h");
  return `${dayPart} às ${timePart}`;
}

export function formatDeadlineLabel(isoDate, time = "23:59") {
  const [year, month, day] = String(isoDate).split("-");
  if (!year || !month || !day) return isoDate;
  const [hour = "23", minute = "59"] = String(time).split(":");
  return `${day}/${month}/${year} às ${hour}h${minute}`;
}

export function createDemoStore() {
  let seq = 1;
  const nextId = (prefix) => `${prefix}-${Date.now()}-${seq++}`;

  let state = {
    ...createInitialState(),
    user: null,
    offline: false,
    selectedTurmaId: "ihc-a-2026-2",
  };

  const listeners = new Set();
  const notify = () => {
    for (const listener of listeners) listener(state);
  };

  return {
    getState() {
      return state;
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },

    authenticate(email, password) {
      const normalized = String(email || "").trim().toLowerCase();
      const account = demoAccounts.find(
        (acc) => acc.email.toLowerCase() === normalized && acc.password === String(password || ""),
      );
      if (!account) {
        return {
          ok: false,
          error:
            "Credenciais inválidas. Confira o e-mail institucional e a senha ou selecione uma das contas de demonstração.",
        };
      }
      state = { ...state, user: account };
      notify();
      return { ok: true, account };
    },

    loginWithDemo(accountId) {
      const account = demoAccounts.find((acc) => acc.id === accountId);
      if (!account) return { ok: false };
      state = { ...state, user: account };
      notify();
      return { ok: true, account };
    },

    logout() {
      state = { ...state, user: null, offline: false };
      notify();
    },

    setSelectedTurma(turmaId) {
      if (!state.turmas.some((t) => t.id === turmaId)) return;
      state = { ...state, selectedTurmaId: turmaId };
      notify();
    },

    setOffline(value) {
      state = { ...state, offline: Boolean(value) };
      notify();
    },

    saveMaterialOffline(materialId) {
      if (!state.user || state.offline) return false;
      const userId = state.user.id;
      state = {
        ...state,
        materials: state.materials.map((mat) => {
          if (mat.id !== materialId) return mat;
          if (mat.savedBy.includes(userId)) return mat;
          return { ...mat, savedBy: [...mat.savedBy, userId] };
        }),
      };
      notify();
      return true;
    },

    submitActivityDelivery(atividadeId, arquivo, tamanho = "1,7 MB", shouldFail = false) {
      if (!state.user || state.user.role !== "aluno") {
        return { ok: false, reason: "Apenas discentes podem enviar entregas." };
      }
      const activity = state.activities.find((a) => a.id === atividadeId);
      const turma = state.turmas.find((t) => t.id === activity?.turmaId);
      if (!activity || !turma || !canSubmitActivity(turma, activity)) {
        return { ok: false, reason: "Envio bloqueado para esta atividade." };
      }

      const result = applyConfirmedSubmission(
        state.deliveries,
        {
          atividadeId,
          alunoId: state.user.id,
          aluno: state.user.name,
          arquivo,
          tamanho,
          recebidoEm: formatEventTime(),
        },
        shouldFail,
      );

      if (result.ok) {
        state = { ...state, deliveries: result.deliveries };
        notify();
      }
      return result;
    },

    publishMaterial({ turmaId, titulo, arquivo, tamanho = "1,4 MB", paginas = 5, descricao = "" }) {
      const turma = state.turmas.find((t) => t.id === turmaId);
      if (!state.user || state.user.role !== "professor" || !turma || turma.status !== "Em andamento") {
        return null;
      }
      const id = nextId("material");
      const newMaterial = {
        id,
        turmaId,
        titulo: titulo.trim(),
        arquivo: arquivo.trim(),
        formato: arquivo.toLowerCase().endsWith(".pdf") ? "PDF" : "Documento",
        tamanho,
        paginas,
        publicadoEm: new Intl.DateTimeFormat("pt-BR").format(new Date()),
        descricao:
          descricao.trim() ||
          `Material publicado por ${state.user.name} para ${turma.disciplina} (${turma.turma} · ${turma.semestre}).`,
        conteudo: [
          `Leitura publicada por ${state.user.name} na oferta ${turma.disciplina} · ${turma.turma} · ${turma.semestre}.`,
          `Arquivo vinculado: ${arquivo.trim()} (${tamanho}).`,
          "Você pode salvar este material enquanto estiver conectado para consultá-lo também no cenário sem conexão.",
        ],
        savedBy: [],
      };
      const newNotification = {
        id: nextId("notif"),
        turmaId,
        titulo: `Novo material: ${newMaterial.titulo}`,
        texto: `${newMaterial.arquivo} foi disponibilizado em ${turma.disciplina} (${turma.turma}).`,
        data: "Agora",
        destino: "material",
        destinoId: id,
        lida: false,
      };
      state = {
        ...state,
        materials: [newMaterial, ...state.materials],
        notifications: [newNotification, ...state.notifications],
      };
      notify();
      return newMaterial;
    },

    publishActivity({ turmaId, titulo, instrucoes, dataPrazo, horario = "23:59", tipo, substitutaDe = "" }) {
      const turma = state.turmas.find((t) => t.id === turmaId);
      if (!state.user || state.user.role !== "professor" || !turma || turma.status !== "Em andamento") {
        return null;
      }
      const id = nextId("atividade");
      const prazo = formatDeadlineLabel(dataPrazo, horario);
      const newActivity = {
        id,
        turmaId,
        titulo: titulo.trim(),
        instrucoes: instrucoes.trim(),
        dataPrazo,
        prazo,
        status: "Aberta",
        tipo: tipo === "Em grupo" ? "Em grupo" : "Individual",
        ...(substitutaDe ? { substitutaDe } : {}),
      };
      const newNotification = {
        id: nextId("notif"),
        turmaId,
        titulo: substitutaDe
          ? `Atividade substituta: ${newActivity.titulo}`
          : `Nova atividade: ${newActivity.titulo}`,
        texto: `Prazo até ${prazo} (${newActivity.tipo}).`,
        data: "Agora",
        destino: "atividade",
        destinoId: id,
        lida: false,
      };
      state = {
        ...state,
        activities: [newActivity, ...state.activities],
        notifications: [newNotification, ...state.notifications],
      };
      notify();
      return newActivity;
    },

    cancelActivity(atividadeId) {
      const activity = state.activities.find((a) => a.id === atividadeId);
      const turma = state.turmas.find((t) => t.id === activity?.turmaId);
      if (!state.user || state.user.role !== "professor" || !activity || !turma || turma.status !== "Em andamento") {
        return false;
      }
      state = {
        ...state,
        activities: state.activities.map((item) =>
          item.id === atividadeId ? { ...item, status: "Cancelada" } : item,
        ),
        notifications: [
          {
            id: nextId("notif"),
            turmaId: turma.id,
            titulo: `Atividade cancelada: ${activity.titulo}`,
            texto: "Novos envios na atividade original foram bloqueados. As entregas já confirmadas permanecem registradas.",
            data: "Agora",
            destino: "atividade",
            destinoId: activity.id,
            lida: false,
          },
          ...state.notifications,
        ],
      };
      notify();
      return true;
    },

    addActivityDoubt(atividadeId, texto) {
      const activity = state.activities.find((a) => a.id === atividadeId);
      const turma = state.turmas.find((t) => t.id === activity?.turmaId);
      if (!state.user || !activity || !turma || turma.status !== "Em andamento" || !texto.trim()) {
        return null;
      }
      const doubt = {
        id: nextId("duvida"),
        turmaId: turma.id,
        atividadeId,
        autor: state.user.name,
        perguntadoEm: formatEventTime(),
        texto: texto.trim(),
        resposta: "",
        respondidoPor: "",
        respondidoEm: "",
      };
      state = { ...state, doubts: [doubt, ...state.doubts] };
      notify();
      return doubt;
    },

    answerActivityDoubt(duvidaId, resposta) {
      const doubt = state.doubts.find((d) => d.id === duvidaId);
      const turma = state.turmas.find((t) => t.id === doubt?.turmaId);
      if (
        !state.user ||
        state.user.role !== "professor" ||
        !doubt ||
        !turma ||
        turma.status !== "Em andamento" ||
        !resposta.trim()
      ) {
        return false;
      }
      state = {
        ...state,
        doubts: state.doubts.map((item) =>
          item.id === duvidaId
            ? {
                ...item,
                resposta: resposta.trim(),
                respondidoPor: state.user.name,
                respondidoEm: formatEventTime(),
              }
            : item,
        ),
      };
      notify();
      return true;
    },

    addContributionComment(contribuicaoId, texto) {
      const contribution = state.contributions.find((c) => c.id === contribuicaoId);
      const turma = state.turmas.find((t) => t.id === contribution?.turmaId);
      if (
        !state.user ||
        !contribution ||
        !turma ||
        turma.status !== "Em andamento" ||
        !canAccessContribution(contribution, state.user, turma.id) ||
        !texto.trim()
      ) {
        return null;
      }
      const comment = {
        id: nextId("coment"),
        autor: state.user.name,
        papel: state.user.role === "professor" ? "Professor" : "Discente",
        texto: texto.trim(),
        horario: formatEventTime(),
      };
      state = {
        ...state,
        contributions: state.contributions.map((item) =>
          item.id === contribuicaoId
            ? { ...item, comentarios: [...item.comentarios, comment] }
            : item,
        ),
      };
      notify();
      return comment;
    },

    addGroupContribution({ turmaId, atividadeId, grupoId, titulo, texto }) {
      const turma = state.turmas.find((t) => t.id === turmaId);
      if (!state.user || !turma || turma.status !== "Em andamento" || !titulo.trim() || !texto.trim()) {
        return null;
      }
      const templateGroup = state.contributions.find(
        (c) => c.turmaId === turmaId && c.grupoId === grupoId && c.membros.includes(state.user.name),
      );
      if (!templateGroup) return null;

      const contribution = {
        id: nextId("contrib"),
        turmaId,
        atividadeId,
        grupoId: templateGroup.grupoId,
        grupo: templateGroup.grupo,
        membros: [...templateGroup.membros],
        autor: state.user.name,
        horario: formatEventTime(),
        titulo: titulo.trim(),
        texto: texto.trim(),
        comentarios: [],
      };
      state = {
        ...state,
        contributions: [contribution, ...state.contributions],
      };
      notify();
      return contribution;
    },

    requestClassAccess(turmaId) {
      if (!state.user || state.user.role !== "aluno") return null;
      const turma = state.turmas.find((t) => t.id === turmaId);
      if (!turma) return null;
      const existingPending = state.requests.find(
        (r) => r.turmaId === turmaId && r.solicitanteId === state.user.id && r.status === "Pendente",
      );
      if (existingPending) return existingPending;

      const request = {
        id: nextId("req"),
        turmaId,
        solicitanteId: state.user.id,
        solicitante: state.user.name,
        emailSolicitante: state.user.email,
        status: "Pendente",
        criadaEm: formatEventTime(),
        decididaEm: "",
        decididaPor: "",
      };
      state = {
        ...state,
        requests: [request, ...state.requests],
        turmas: state.turmas.map((item) =>
          item.id === turmaId ? { ...item, access: "pendente" } : item,
        ),
      };
      notify();
      return request;
    },

    decideAccessRequest(requestId, decision) {
      if (!state.user || state.user.role !== "admin") return null;
      if (!["Aprovada", "Recusada", "Pendente"].includes(decision)) return null;
      const result = applyAdminRequestDecision(state.turmas, state.requests, requestId, decision, {
        decididaEm: decision === "Pendente" ? "" : formatEventTime(),
        decididaPor: decision === "Pendente" ? "" : state.user.name,
      });
      state = {
        ...state,
        turmas: result.turmas,
        requests: result.requests,
      };
      notify();
      return result.updated;
    },

    markNotificationRead(notificationId) {
      state = {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === notificationId ? { ...n, lida: true } : n,
        ),
      };
      notify();
    },

    getVisibleNotificationsForUser(user = state.user) {
      if (!user || user.role === "admin") return [];
      const accessibleIds = new Set(
        state.turmas.filter((t) => isTurmaAccessibleForUser(t, user)).map((t) => t.id),
      );
      return state.notifications.filter((n) => accessibleIds.has(n.turmaId));
    },

    resetDemo() {
      const currentUser = state.user;
      state = {
        ...createInitialState(),
        user: currentUser,
        offline: false,
        selectedTurmaId: "ihc-a-2026-2",
      };
      notify();
    },
  };
}
