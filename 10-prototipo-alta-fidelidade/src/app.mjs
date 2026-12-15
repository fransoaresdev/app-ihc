import { renderRoute } from "./render.mjs";
import { buildHashUrl, parseHashUrl } from "./router.mjs";
import { createDemoStore } from "./store.mjs";

export function mountPrototypeApp(rootElement, win = window) {
  const store = createDemoStore();
  let loadingTimer = null;
  let lastMaterialPath = "";

  const uiState = {
    loginEmail: "",
    loginPassword: "",
    showPassword: false,
    loginError: "",
    switcherOpen: false,
    flashTurmasNotice: "",
    flashDoubtSent: false,
    flashCommentSent: false,
    doubtFormOpen: false,
    contribFormOpen: false,
    resetConfirmed: false,
    loadingMaterialId: "",
    draftByActivity: {},
    publishMaterialDraft: { titulo: "", arquivo: "", tamanho: "1,4 MB", published: null },
    publishActivityDraft: {},
  };

  function getRoute() {
    return parseHashUrl(win.location.hash || "#/entrar");
  }

  function navigate(hashUrl, replace = false) {
    if (replace) {
      const base = win.location.href.split("#")[0];
      win.location.replace(`${base}${hashUrl}`);
    } else {
      win.location.hash = hashUrl;
    }
  }

  function getActivityDraft(activityId) {
    if (!uiState.draftByActivity[activityId]) {
      uiState.draftByActivity[activityId] = {
        fileName: "",
        fileSize: "",
        simulateFailure: false,
        outcome: null,
        confirmCancelOpen: false,
      };
    }
    return uiState.draftByActivity[activityId];
  }

  function getPublishActivityDraft(draftKey, state, origemId) {
    if (!uiState.publishActivityDraft[draftKey]) {
      const orig = origemId ? state.activities.find((a) => a.id === origemId) : null;
      uiState.publishActivityDraft[draftKey] = {
        titulo: orig ? `${orig.titulo} — Atividade substituta` : "",
        instrucoes: orig
          ? `Nova oportunidade referente a “${orig.titulo}”. Quem já confirmou entrega na atividade original pode enviar nesta substituta de forma facultativa durante o novo prazo.`
          : "",
        dataPrazo: "2026-12-22",
        horario: "23:59",
        tipo: orig?.tipo || "Individual",
        published: null,
      };
    }
    return uiState.publishActivityDraft[draftKey];
  }

  function startMaterialLoading(materialId) {
    if (loadingTimer) win.clearTimeout(loadingTimer);
    uiState.loadingMaterialId = materialId;
    render();
    loadingTimer = win.setTimeout(() => {
      if (uiState.loadingMaterialId === materialId) {
        uiState.loadingMaterialId = "";
        render();
      }
    }, 420);
  }

  function render() {
    const route = getRoute();
    const state = store.getState();

    // Preserva foco e cursor durante digitação em campos controlados
    const activeEl = win.document.activeElement;
    const preserveFocusId =
      activeEl && rootElement.contains(activeEl) && activeEl.id ? activeEl.id : "";
    const selStart = preserveFocusId && typeof activeEl.selectionStart === "number" ? activeEl.selectionStart : null;
    const selEnd = preserveFocusId && typeof activeEl.selectionEnd === "number" ? activeEl.selectionEnd : null;

    if (route.params.turmaId && route.params.turmaId !== state.selectedTurmaId) {
      store.setSelectedTurma(route.params.turmaId);
    }

    const currentMaterialPath =
      route.name === "turma-material-detalhe" ? `${route.params.turmaId}/${route.params.materialId}` : "";
    if (currentMaterialPath && currentMaterialPath !== lastMaterialPath) {
      lastMaterialPath = currentMaterialPath;
      startMaterialLoading(route.params.materialId);
      return;
    }
    if (!currentMaterialPath) {
      lastMaterialPath = "";
    }

    rootElement.innerHTML = renderRoute(store.getState(), route, uiState);

    if (preserveFocusId) {
      const nextEl = win.document.getElementById(preserveFocusId);
      if (nextEl) {
        nextEl.focus();
        if (selStart !== null && typeof nextEl.setSelectionRange === "function") {
          try {
            nextEl.setSelectionRange(selStart, selEnd ?? selStart);
          } catch {
            // Tipos como search/email em certos navegadores ignoram setSelectionRange
          }
        }
      }
    }
  }

  function redirectAfterLogin(account) {
    uiState.loginError = "";
    uiState.switcherOpen = false;
    if (account.role === "admin") {
      navigate("#/admin/solicitacoes");
    } else {
      navigate("#/turmas");
    }
  }

  // Delegação de cliques
  rootElement.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const route = getRoute();

    switch (action) {
      case "demo-login": {
        const accountId = btn.getAttribute("data-account-id");
        const res = store.loginWithDemo(accountId);
        if (res.ok) redirectAfterLogin(res.account);
        break;
      }

      case "quick-switch-account": {
        const accountId = btn.getAttribute("data-account-id");
        const res = store.loginWithDemo(accountId);
        if (res.ok) {
          uiState.switcherOpen = false;
          uiState.resetConfirmed = false;
          if (res.account.role === "admin") {
            navigate("#/admin/solicitacoes");
          } else if (route.name === "login" || route.name.startsWith("admin-")) {
            navigate("#/turmas");
          } else {
            render();
          }
        }
        break;
      }

      case "toggle-password-visibility":
        uiState.showPassword = !uiState.showPassword;
        render();
        break;

      case "toggle-offline":
        store.setOffline(!store.getState().offline);
        break;

      case "open-class-switcher":
        uiState.switcherOpen = true;
        render();
        break;

      case "close-class-switcher":
        uiState.switcherOpen = false;
        render();
        break;

      case "close-class-switcher-backdrop":
        if (event.target === btn) {
          uiState.switcherOpen = false;
          render();
        }
        break;

      case "switch-turma-item": {
        const turmaId = btn.getAttribute("data-turma-id");
        uiState.switcherOpen = false;
        if (turmaId) store.setSelectedTurma(turmaId);
        break;
      }

      case "select-turma-card": {
        const turmaId = btn.getAttribute("data-turma-id");
        if (turmaId) store.setSelectedTurma(turmaId);
        break;
      }

      case "request-class-access": {
        const turmaId = btn.getAttribute("data-turma-id");
        const turma = store.getState().turmas.find((t) => t.id === turmaId);
        const created = store.requestClassAccess(turmaId);
        if (created && turma) {
          uiState.flashTurmasNotice = `Solicitação enviada para ${turma.disciplina} (${turma.turma} · ${turma.semestre}). Estado atual: Pendente.`;
          render();
        }
        break;
      }

      case "admin-decide-request": {
        const requestId = btn.getAttribute("data-request-id");
        const decision = btn.getAttribute("data-decision");
        store.decideAccessRequest(requestId, decision);
        break;
      }

      case "save-material-offline": {
        const materialId = btn.getAttribute("data-material-id");
        store.saveMaterialOffline(materialId);
        break;
      }

      case "replay-material-loading": {
        const materialId = btn.getAttribute("data-material-id");
        if (materialId) startMaterialLoading(materialId);
        break;
      }

      case "pick-sample-student-file": {
        const activityId = btn.getAttribute("data-activity-id");
        const fileName = btn.getAttribute("data-file-name");
        const fileSize = btn.getAttribute("data-file-size") || "1,7 MB";
        const draft = getActivityDraft(activityId);
        draft.fileName = fileName;
        draft.fileSize = fileSize;
        draft.outcome = null;
        render();
        break;
      }

      case "clear-draft-file": {
        const activityId = btn.getAttribute("data-activity-id");
        const draft = getActivityDraft(activityId);
        draft.fileName = "";
        draft.fileSize = "";
        render();
        break;
      }

      case "confirm-student-delivery": {
        const activityId = btn.getAttribute("data-activity-id");
        const draft = getActivityDraft(activityId);
        if (!draft.fileName) return;
        const attemptedFile = draft.fileName;
        const result = store.submitActivityDelivery(
          activityId,
          draft.fileName,
          draft.fileSize || "1,7 MB",
          draft.simulateFailure,
        );
        if (result.ok) {
          draft.fileName = "";
          draft.fileSize = "";
          draft.simulateFailure = false;
          draft.outcome = { type: "success" };
        } else {
          draft.outcome = { type: "failure", attemptedFile };
        }
        render();
        break;
      }

      case "prompt-cancel-activity": {
        const activityId = btn.getAttribute("data-activity-id");
        getActivityDraft(activityId).confirmCancelOpen = true;
        render();
        break;
      }

      case "dismiss-cancel-activity": {
        const activityId = btn.getAttribute("data-activity-id");
        getActivityDraft(activityId).confirmCancelOpen = false;
        render();
        break;
      }

      case "confirm-cancel-activity": {
        const activityId = btn.getAttribute("data-activity-id");
        getActivityDraft(activityId).confirmCancelOpen = false;
        store.cancelActivity(activityId);
        break;
      }

      case "pick-sample-prof-file": {
        const fileName = btn.getAttribute("data-file-name");
        const fileSize = btn.getAttribute("data-file-size") || "1,4 MB";
        uiState.publishMaterialDraft.arquivo = fileName;
        uiState.publishMaterialDraft.tamanho = fileSize;
        render();
        break;
      }

      case "reset-publish-material": {
        uiState.publishMaterialDraft = { titulo: "", arquivo: "", tamanho: "1,4 MB", published: null };
        render();
        break;
      }

      case "select-activity-type": {
        const draftKey = btn.getAttribute("data-draft-key") || "nova";
        const actType = btn.getAttribute("data-activity-type");
        const d = getPublishActivityDraft(draftKey, store.getState(), route.query.origem || "");
        d.tipo = actType === "Em grupo" ? "Em grupo" : "Individual";
        render();
        break;
      }

      case "open-notification": {
        const notifId = btn.getAttribute("data-notification-id");
        if (notifId) store.markNotificationRead(notifId);
        break;
      }

      case "reset-demo":
        uiState.draftByActivity = {};
        uiState.publishMaterialDraft = { titulo: "", arquivo: "", tamanho: "1,4 MB", published: null };
        uiState.publishActivityDraft = {};
        uiState.flashTurmasNotice = "";
        uiState.resetConfirmed = true;
        store.resetDemo();
        break;

      case "logout":
        store.logout();
        uiState.loginPassword = "";
        uiState.loginError = "";
        navigate("#/entrar");
        break;
    }
  });

  // Delegação de inputs de texto / busca em tempo real
  rootElement.addEventListener("input", (event) => {
    const target = event.target;
    const route = getRoute();

    if (target.id === "login-email") {
      uiState.loginEmail = target.value;
      return;
    }
    if (target.id === "login-password") {
      uiState.loginPassword = target.value;
      return;
    }

    const inputRole = target.getAttribute("data-input");
    if (inputRole === "turmas-search") {
      const nextUrl = buildHashUrl("/turmas", {
        aba: route.query.aba || "atuais",
        q: target.value,
      });
      navigate(nextUrl, true);
      render();
      return;
    }

    if (inputRole === "materials-search") {
      const nextUrl = buildHashUrl(`/turmas/${route.params.turmaId}/materiais`, {
        q: target.value,
      });
      navigate(nextUrl, true);
      render();
      return;
    }

    if (inputRole === "pub-mat-title") {
      uiState.publishMaterialDraft.titulo = target.value;
      const submitBtn = rootElement.querySelector("#publish-material-form button[type='submit']");
      if (submitBtn) {
        submitBtn.disabled = !uiState.publishMaterialDraft.titulo.trim() || !uiState.publishMaterialDraft.arquivo;
      }
      return;
    }

    if (inputRole === "pub-act-field") {
      const draftKey = target.getAttribute("data-draft-key") || "nova";
      const d = getPublishActivityDraft(draftKey, store.getState(), route.query.origem || "");
      const fieldName = target.getAttribute("name");
      if (fieldName && fieldName in d) {
        d[fieldName] = target.value;
      }
    }
  });

  // Delegação de selects, checkboxes e inputs de arquivo
  rootElement.addEventListener("change", (event) => {
    const target = event.target;
    const route = getRoute();

    const fileRole = target.getAttribute("data-file-input");
    if (fileRole === "student-delivery") {
      const activityId = target.getAttribute("data-activity-id");
      const file = target.files && target.files[0];
      if (file && activityId) {
        const draft = getActivityDraft(activityId);
        draft.fileName = file.name;
        draft.fileSize = file.size ? `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1).replace(".", ",")} MB` : "1,5 MB";
        draft.outcome = null;
        render();
      }
      return;
    }

    if (fileRole === "prof-material") {
      const file = target.files && target.files[0];
      if (file) {
        uiState.publishMaterialDraft.arquivo = file.name;
        uiState.publishMaterialDraft.tamanho = file.size
          ? `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`
          : "1,4 MB";
        render();
      }
      return;
    }

    const changeRole = target.getAttribute("data-change");
    if (changeRole === "toggle-simulate-failure") {
      const activityId = target.getAttribute("data-activity-id");
      const draft = getActivityDraft(activityId);
      draft.simulateFailure = Boolean(target.checked);
      render();
      return;
    }

    if (changeRole === "filter-global-notifications") {
      navigate(buildHashUrl("/notificacoes", { turma: target.value }));
      return;
    }

    if (changeRole === "filter-admin-requests") {
      navigate(buildHashUrl("/admin/solicitacoes", { status: target.value }));
      return;
    }

    if (changeRole === "filter-doubt-activity") {
      const turmaId = target.getAttribute("data-turma-id") || route.params.turmaId;
      navigate(buildHashUrl(`/turmas/${turmaId}/interacoes`, { aba: "duvidas", atividade: target.value }));
    }
  });

  // Delegação de formulários
  rootElement.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;

    if (form.id === "login-form") {
      const fd = new FormData(form);
      const email = String(fd.get("email") || uiState.loginEmail || "");
      const password = String(fd.get("password") || uiState.loginPassword || "");
      uiState.loginEmail = email;
      uiState.loginPassword = password;
      const res = store.authenticate(email, password);
      if (!res.ok) {
        uiState.loginError = res.error;
        render();
      } else {
        redirectAfterLogin(res.account);
      }
      return;
    }

    if (form.id === "new-doubt-form") {
      const fd = new FormData(form);
      const atividadeId = String(fd.get("atividadeId") || "");
      const texto = String(fd.get("texto") || "");
      const created = store.addActivityDoubt(atividadeId, texto);
      if (created) {
        uiState.flashDoubtSent = true;
        uiState.doubtFormOpen = false;
        render();
      }
      return;
    }

    if (form.classList.contains("doubt-answer-form")) {
      const doubtId = form.getAttribute("data-doubt-id");
      const fd = new FormData(form);
      const resposta = String(fd.get("resposta") || "");
      if (doubtId && resposta.trim()) {
        store.answerActivityDoubt(doubtId, resposta);
      }
      return;
    }

    if (form.id === "new-contribution-form") {
      const fd = new FormData(form);
      const turmaId = form.getAttribute("data-turma-id");
      const atividadeId = form.getAttribute("data-atividade-id");
      const grupoId = String(fd.get("grupoId") || "");
      const titulo = String(fd.get("titulo") || "");
      const texto = String(fd.get("texto") || "");
      const created = store.addGroupContribution({ turmaId, atividadeId, grupoId, titulo, texto });
      if (created) {
        uiState.contribFormOpen = false;
        render();
      }
      return;
    }

    if (form.id === "comment-contribution-form") {
      const contribId = form.getAttribute("data-contribution-id");
      const fd = new FormData(form);
      const texto = String(fd.get("texto") || "");
      const created = store.addContributionComment(contribId, texto);
      if (created) {
        uiState.flashCommentSent = true;
        render();
      }
      return;
    }

    if (form.id === "publish-material-form") {
      const turmaId = form.getAttribute("data-turma-id");
      const d = uiState.publishMaterialDraft;
      if (!d.titulo.trim() || !d.arquivo) return;
      const created = store.publishMaterial({
        turmaId,
        titulo: d.titulo,
        arquivo: d.arquivo,
        tamanho: d.tamanho,
      });
      if (created) {
        uiState.publishMaterialDraft = {
          titulo: "",
          arquivo: "",
          tamanho: "1,4 MB",
          published: created,
        };
        render();
      }
      return;
    }

    if (form.id === "publish-activity-form") {
      const turmaId = form.getAttribute("data-turma-id");
      const origemId = form.getAttribute("data-origem-id") || "";
      const draftKey = origemId || "nova";
      const fd = new FormData(form);
      const d = getPublishActivityDraft(draftKey, store.getState(), origemId);
      const created = store.publishActivity({
        turmaId,
        titulo: String(fd.get("titulo") || d.titulo),
        instrucoes: String(fd.get("instrucoes") || d.instrucoes),
        dataPrazo: String(fd.get("dataPrazo") || d.dataPrazo),
        horario: String(fd.get("horario") || d.horario),
        tipo: d.tipo,
        substitutaDe: origemId,
      });
      if (created) {
        d.published = created;
        render();
      }
    }
  });

  win.addEventListener("hashchange", () => {
    uiState.switcherOpen = false;
    uiState.flashTurmasNotice = "";
    uiState.flashDoubtSent = false;
    uiState.flashCommentSent = false;
    uiState.resetConfirmed = false;
    win.scrollTo({ top: 0, behavior: "instant" });
    render();
  });

  store.subscribe(() => render());

  if (!win.location.hash) {
    navigate("#/entrar", true);
  }
  render();

  return { store, render, navigate };
}
