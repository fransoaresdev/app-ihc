import { sampleStudentFiles } from "./data.mjs";
import { icon } from "./icons.mjs";
import { buildHashUrl, resolveBackTarget } from "./router.mjs";
import {
  canSubmitActivity,
  formatClassLabel,
  getSubmissionBlockReason,
  isTurmaAccessibleForUser,
  matchesMaterialSearch,
  resolveMaterialOfflineView,
} from "./rules.mjs";
import {
  esc,
  renderAppShell,
  renderBadge,
  renderEmptyState,
  renderFileRow,
  renderLoadingState,
  renderNotice,
  renderSectionHeader,
  renderStatusBadge,
} from "./ui.mjs";

function guardClassAccess(state, route, uiState, pageTitle) {
  const turma = state.turmas.find((t) => t.id === route.params.turmaId);
  if (!turma) {
    return {
      blockedHtml: renderAppShell({
        state,
        route,
        uiState,
        title: pageTitle,
        bodyHtml: renderNotice({
          tone: "danger",
          title: "Turma não encontrada",
          body: "Selecione uma oferta válida em Minhas turmas.",
        }),
      }),
    };
  }
  if (!isTurmaAccessibleForUser(turma, state.user)) {
    return {
      blockedHtml: renderAppShell({
        state,
        route,
        uiState,
        title: "Acesso restrito",
        turma,
        bodyHtml: `
          ${renderNotice({
            tone: "warning",
            title: "Serviços da turma indisponíveis",
            body: "Este conteúdo exige solicitação aprovada pelo administrador acadêmico.",
          })}
          <a href="#/solicitacoes" class="btn btn-primary btn-full">Acompanhar solicitações</a>
        `,
      }),
    };
  }
  return { turma };
}

export function renderMaterialsListView(state, route, uiState) {
  const guard = guardClassAccess(state, route, uiState, "Materiais");
  if (guard.blockedHtml) return guard.blockedHtml;
  const { turma } = guard;

  const q = route.query.q || "";
  const classMaterials = state.materials.filter((m) => m.turmaId === turma.id);
  const filtered = classMaterials.filter((m) => matchesMaterialSearch(m, turma.id, q));
  const userId = state.user?.id;

  const bodyHtml = `
    <details ${q ? 'open' : ''}>
      <summary class="btn btn-secondary btn-sm" aria-label="Buscar materiais" style="width:max-content;margin-left:auto">${icon('search', 18)}</summary>
      <div class="field">
      <input
        id="material-search-input"
        aria-label="Título ou nome do arquivo"
        type="search"
        class="input"
        placeholder="Título ou nome do arquivo"
        value="${esc(q)}"
        data-input="materials-search"
      />
      </div>
    </details>

    <section class="stack-sm">
      ${renderSectionHeader(
        q.trim() ? `Resultados na turma para “${q}”` : "Arquivos da turma",
        `${filtered.length} de ${classMaterials.length} ${classMaterials.length === 1 ? "material" : "materiais"}`,
        q.trim()
          ? `<a href="${esc(buildHashUrl(`/turmas/${turma.id}/materiais`))}" class="btn btn-secondary btn-sm">Limpar</a>`
          : "",
      )}

      ${
        filtered.length === 0
          ? renderEmptyState({
              iconName: "search",
              title: "Nenhum material encontrado nesta turma",
              description: "A pesquisa consulta somente os arquivos publicados nesta oferta. Tente outro termo ou limpe a busca.",
              actionHtml: q.trim()
                ? `<a href="${esc(buildHashUrl(`/turmas/${turma.id}/materiais`))}" class="btn btn-secondary btn-sm">Ver todos da turma</a>`
                : "",
            })
          : filtered
              .map((mat) => {
                const offlineView = resolveMaterialOfflineView(mat, userId, state.offline);
                const detailHref = buildHashUrl(`/turmas/${turma.id}/materiais/${mat.id}`, { q });
                return `
                  <a href="${esc(detailHref)}" class="card card-interactive">
                    <div class="row-between">
                      <div class="row-wrap">
                        ${renderBadge(`${mat.formato} · ${mat.paginas} pág.`, "info")}
                        ${offlineView.saved ? renderBadge("Downloaded (local)", "success") : ""}
                        ${offlineView.mode === "unavailable" ? renderStatusBadge("Indisponível offline") : ""}
                      </div>
                      <span style="color:var(--primary)">${icon("chevronRight", 17)}</span>
                    </div>
                    <h3 style="margin:9px 0 4px;font-size:0.93rem;font-weight:800">${esc(mat.titulo)}</h3>
                    <p class="muted-text" style="margin:0">${esc(mat.descricao)}</p>
                    <p style="margin:8px 0 0;font-size:0.74rem;font-weight:700;color:var(--muted)">
                      ${esc(mat.arquivo)} · ${esc(mat.tamanho)} · Semestre ${esc(turma.semestre)}
                    </p>
                  </a>
                `;
              })
              .join("")
      }
    </section>

    ${
      state.user?.role === "professor" && turma.status === "Em andamento"
        ? `<a href="${esc(buildHashUrl(`/turmas/${turma.id}/publicar-material`))}" class="btn btn-primary btn-full">${icon("upload", 16)}<span>Publicar novo material</span></a>`
        : ""
    }
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Materiais",
    subtitle: formatClassLabel(turma, false),
    turma,
    bodyHtml,
  });
}

export function renderMaterialDetailView(state, route, uiState) {
  const guard = guardClassAccess(state, route, uiState, "Detalhe do material");
  if (guard.blockedHtml) return guard.blockedHtml;
  const { turma } = guard;

  const material = state.materials.find(
    (m) => m.id === route.params.materialId && m.turmaId === turma.id,
  );

  if (!material) {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Material não encontrado",
      turma,
      bodyHtml: renderNotice({
        tone: "danger",
        title: "Arquivo indisponível nesta oferta",
        body: "Verifique se o material pertence à turma atualmente selecionada.",
      }),
    });
  }

  const backTarget = resolveBackTarget(route);
  const isLoading = uiState.loadingMaterialId === material.id;
  const offlineView = resolveMaterialOfflineView(material, state.user?.id, state.offline);

  const bodyHtml = isLoading
    ? renderLoadingState(`Carregando “${material.titulo}”…`)
    : `
      <div class="card card-muted">
        <div class="switch-row">
          <span class="icon-tile" style="background:var(--card-bg)">
            ${icon(state.offline ? "wifiOff" : "wifi", 18)}
          </span>
          <div>
            <p style="margin:0;font-size:0.83rem;font-weight:800">
              ${state.offline ? "Modo sem conexão ativo" : "Conexão ativa"}
            </p>
            <p class="muted-text" style="margin:2px 0 0">
              Alterne aqui para testar a leitura offline deste material
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked="${state.offline ? "true" : "false"}"
            aria-label="Simular cenário sem conexão na leitura"
            class="toggle-switch"
            data-action="toggle-offline"
          >
            <span class="toggle-knob"></span>
          </button>
        </div>
      </div>

      ${
        offlineView.mode === "unavailable"
          ? `
            ${renderNotice({
              tone: "warning",
              iconName: "wifiOff",
              title: "Material não disponível offline",
              body: `Não há cópia salva de <strong>${esc(material.arquivo)}</strong> neste dispositivo. Desative o cenário sem conexão e utilize “Salvar para acesso offline”.`,
            })}
            ${renderEmptyState({
              iconName: "wifiOff",
              title: "Sem cópia local salva",
              description: "Para ler sem internet, é necessário salvar o material previamente enquanto estiver conectado.",
              actionHtml: `<button type="button" class="btn btn-primary btn-sm" data-action="toggle-offline">${icon("wifi", 15)}<span>Reconectar agora</span></button>`,
            })}
          `
          : `
            ${
              offlineView.mode === "offline-copy"
                ? renderNotice({
                    tone: "success",
                    iconName: "download",
                    title: "Lendo cópia salva para acesso offline",
                    body: `Exibindo a cópia local de <strong>${esc(material.arquivo)}</strong> (${esc(formatClassLabel(turma, false))}) sem necessidade de conexão.`,
                  })
                : ""
            }

            <article class="card stack-md" aria-label="Conteúdo do material">
              <div class="row-between">
                <span class="row-wrap">
                  ${renderBadge(`Semestre ${turma.semestre}`, "info")}
                  ${renderBadge(`${turma.disciplina} · ${turma.turma}`, "neutral")}
                </span>
                ${offlineView.saved ? renderBadge("Downloaded (local)", "success") : ""}
              </div>

              <div>
                <p style="margin:0;font-size:0.72rem;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:var(--primary)">
                  Leitura · ${esc(material.formato)} · ${material.paginas} páginas
                </p>
                <h2 style="margin:5px 0 6px;font-size:1.1rem;font-weight:800">${esc(material.titulo)}</h2>
                <p class="muted-text" style="margin:0">${esc(material.descricao)}</p>
              </div>

              ${renderFileRow(
                material.arquivo,
                `${material.tamanho} · Publicado em ${material.publicadoEm} · Semestre ${turma.semestre}`,
              )}

              <div style="border-top:1px solid var(--border);padding-top:12px" class="stack-sm">
                ${material.conteudo
                  .map(
                    (paragrafo) => `
                      <p style="margin:0;font-size:0.88rem;line-height:1.58;color:var(--ink)">
                        ${esc(paragrafo)}
                      </p>
                    `,
                  )
                  .join("")}
              </div>
            </article>

            ${
              !offlineView.saved
                ? `
                  <button
                    type="button"
                    class="btn btn-primary btn-full"
                    data-action="save-material-offline"
                    data-material-id="${esc(material.id)}"
                    ${state.offline ? "disabled" : ""}
                  >
                    ${icon("download", 17)}
                    <span>Salvar para acesso offline</span>
                  </button>
                `
                : renderNotice({
                    tone: "success",
                    title: "Cópia salva neste dispositivo",
                    body: "Este arquivo já está disponível para consulta mesmo quando o cenário sem conexão estiver ativado.",
                  })
            }
          `
      }

      <div class="row-between" style="gap:8px">
        ${
          backTarget
            ? `<a href="${esc(backTarget.href)}" class="btn btn-secondary" style="flex:1">${icon("arrowLeft", 15)}<span>${esc(backTarget.label)}</span></a>`
            : ""
        }
        <button type="button" class="btn btn-soft btn-sm" data-action="replay-material-loading" data-material-id="${esc(material.id)}">
          ${icon("loader", 14)} Rever estado Carregando
        </button>
      </div>
    `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: material.titulo,
    subtitle: `${formatClassLabel(turma, false)} · ${material.formato}`,
    turma,
    bodyHtml,
  });
}

export function renderActivitiesListView(state, route, uiState) {
  const guard = guardClassAccess(state, route, uiState, "Atividades");
  if (guard.blockedHtml) return guard.blockedHtml;
  const { turma } = guard;

  const isProfessor = state.user?.role === "professor";
  const classActivities = state.activities.filter((a) => a.turmaId === turma.id);

  const bodyHtml = `
    <section class="stack-sm">
      ${renderSectionHeader(
        "Atividades da turma",
        `${classActivities.length} ${classActivities.length === 1 ? "atividade" : "atividades"} nesta oferta`,
        isProfessor && turma.status === "Em andamento"
          ? `<a href="${esc(buildHashUrl(`/turmas/${turma.id}/publicar-atividade`))}" class="btn btn-primary btn-sm">${icon("plus", 14)}<span>Publicar</span></a>`
          : "",
      )}

      ${
        classActivities.length === 0
          ? renderEmptyState({
              iconName: "clipboard",
              title: "Nenhuma atividade publicada",
              description: "As atividades publicadas pelo docente aparecerão aqui com prazo e situação.",
            })
          : classActivities
              .map((act) => {
                const ownDelivery = state.deliveries.find(
                  (d) => d.atividadeId === act.id && d.alunoId === state.user?.id,
                );
                const totalDeliveries = state.deliveries.filter((d) => d.atividadeId === act.id).length;
                const originalAct = act.substitutaDe
                  ? state.activities.find((o) => o.id === act.substitutaDe)
                  : null;

                return `
                  <a
                    href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades/${act.id}`))}"
                    class="card card-interactive"
                  >
                    <div class="row-between">
                      <div class="row-wrap">
                        ${renderStatusBadge(act.status)}
                        ${renderBadge(act.tipo, "info", act.tipo === "Em grupo" ? "users" : "user")}
                        ${act.substitutaDe ? renderStatusBadge("Substituta") : ""}
                      </div>
                      <span style="color:var(--primary)">${icon("chevronRight", 17)}</span>
                    </div>

                    <h3 style="margin:9px 0 4px;font-size:0.96rem;font-weight:800">${esc(act.titulo)}</h3>
                    <p class="muted-text" style="margin:0;display:flex;align-items:center;gap:6px">
                      ${icon("calendar", 14)}
                      <span>Prazo: <strong>${esc(act.prazo)}</strong></span>
                    </p>
                    ${
                      originalAct
                        ? `<p style="margin:5px 0 0;font-size:0.74rem;font-weight:700;color:var(--warning-text)">Substitui: ${esc(originalAct.titulo)} (Cancelada)</p>`
                        : ""
                    }

                    <div style="margin-top:10px;padding-top:9px;border-top:1px solid var(--border)" class="row-between">
                      ${
                        isProfessor
                          ? `<span style="font-size:0.78rem;font-weight:800;color:var(--primary)">${totalDeliveries} ${totalDeliveries === 1 ? "entrega recebida" : "entregas recebidas"}</span>`
                          : ownDelivery
                            ? `${renderStatusBadge("Entrega recebida")}<span class="muted-text" style="font-size:0.73rem">Versão ${ownDelivery.versao} · ${esc(ownDelivery.arquivo)}</span>`
                            : act.status === "Aberta" && turma.status === "Em andamento"
                              ? `${renderStatusBadge("Pendente")}<span class="muted-text" style="font-size:0.73rem">Aguardando envio de PDF</span>`
                              : `<span class="muted-text" style="font-size:0.75rem;font-weight:700">Sem entrega registrada</span>`
                      }
                    </div>
                  </a>
                `;
              })
              .join("")
      }
    </section>
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Atividades",
    subtitle: formatClassLabel(turma, false),
    turma,
    bodyHtml,
  });
}

export function renderActivityDetailView(state, route, uiState) {
  const guard = guardClassAccess(state, route, uiState, "Detalhe da atividade");
  if (guard.blockedHtml) return guard.blockedHtml;
  const { turma } = guard;

  const activity = state.activities.find(
    (a) => a.id === route.params.atividadeId && a.turmaId === turma.id,
  );

  if (!activity) {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Atividade não encontrada",
      turma,
      bodyHtml: renderNotice({
        tone: "danger",
        title: "Atividade não localizada",
        body: "Volte à lista de atividades da turma.",
      }),
    });
  }

  const isProfessor = state.user?.role === "professor";
  const allowSubmit = canSubmitActivity(turma, activity);
  const blockReason = getSubmissionBlockReason(turma, activity);
  const ownDelivery = state.deliveries.find(
    (d) => d.atividadeId === activity.id && d.alunoId === state.user?.id,
  );
  const classDeliveries = state.deliveries.filter((d) => d.atividadeId === activity.id);

  const originalActivity = activity.substitutaDe
    ? state.activities.find((a) => a.id === activity.substitutaDe)
    : null;
  const ownOriginalDelivery = originalActivity
    ? state.deliveries.find((d) => d.atividadeId === originalActivity.id && d.alunoId === state.user?.id)
    : null;
  const replacementActivity = state.activities.find(
    (a) => a.substitutaDe === activity.id && a.turmaId === turma.id,
  );

  const draft = uiState.draftByActivity?.[activity.id] || {
    fileName: "",
    fileSize: "",
    simulateFailure: false,
    outcome: null,
    confirmCancelOpen: false,
  };

  const backTarget = resolveBackTarget(route);

  const bodyHtml = `
    <div class="row-wrap">
      ${renderStatusBadge(activity.status)}
      ${renderBadge(activity.tipo, "info", activity.tipo === "Em grupo" ? "users" : "user")}
      ${activity.substitutaDe ? renderStatusBadge("Substituta") : ""}
    </div>

    <section class="card stack-sm">
      <h2 class="section-title">Instruções e prazo</h2>
      <p style="margin:0;font-size:0.88rem;line-height:1.55;color:var(--ink)">${esc(activity.instrucoes)}</p>
      <div class="file-row" style="margin-top:4px">
        <span class="icon-tile" style="width:36px;height:36px;background:var(--card-bg)">${icon("calendar", 18)}</span>
        <div>
          <p class="file-row-meta" style="margin:0;font-weight:700">Prazo limite</p>
          <p class="file-row-name">${esc(activity.prazo)}</p>
        </div>
      </div>
    </section>

    ${
      originalActivity
        ? renderNotice({
            tone: "info",
            title: "Atividade substituta com prazo próprio",
            body: ownOriginalDelivery
              ? `Esta atividade substitui <strong>${esc(originalActivity.titulo)}</strong> (Cancelada). Você já entregou <strong>${esc(ownOriginalDelivery.arquivo)}</strong> na original; o envio nesta substituta é <strong>facultativo</strong> durante o prazo.`
              : `Esta atividade substitui <strong>${esc(originalActivity.titulo)}</strong> (Cancelada) e possui identificação e prazo próprios para envio.`,
          })
        : ""
    }

    ${
      replacementActivity
        ? renderNotice({
            tone: "info",
            title: "Há uma atividade substituta aberta",
            body: `A atividade original permanece como <strong>Cancelada</strong>. Consulte a substituta: <a href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades/${replacementActivity.id}`))}" style="font-weight:800;text-decoration:underline">${esc(replacementActivity.titulo)}</a>.`,
          })
        : ""
    }

    ${
      isProfessor
        ? renderProfessorActivityControls(turma, activity, classDeliveries, draft)
        : renderStudentActivitySubmission(turma, activity, ownDelivery, allowSubmit, blockReason, draft)
    }

    <a
      href="${esc(buildHashUrl(`/turmas/${turma.id}/interacoes`, { aba: "duvidas", atividade: activity.id }))}"
      class="btn btn-secondary btn-full"
    >
      ${icon("message", 16)}
      <span>Dúvidas e respostas desta atividade</span>
    </a>

    ${
      route.query.from === "calendario" && backTarget
        ? `
          <a href="${esc(backTarget.href)}" class="btn btn-soft btn-full">
            ${icon("calendar", 16)}
            <span>${esc(backTarget.label)} no calendário</span>
          </a>
        `
        : ""
    }
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: activity.titulo,
    subtitle: `${activity.tipo} · ${activity.status}`,
    turma,
    bodyHtml,
  });
}

function renderProfessorActivityControls(turma, activity, classDeliveries, draft) {
  return `
    <section class="stack-sm">
      <a
        href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades/${activity.id}/entregas`))}"
        class="btn btn-primary btn-full"
      >
        ${icon("clipboardCheck", 17)}
        <span>Ver entregas da atividade (${classDeliveries.length})</span>
      </a>

      ${
        activity.status === "Aberta" && turma.status === "Em andamento"
          ? `
            <div class="card stack-sm">
              <h3 class="section-title">Gestão de prazo e cancelamento</h3>
              <p class="muted-text" style="margin:0">
                Ao cancelar, esta atividade permanece identificada como <strong>Cancelada</strong>, bloqueia novos envios e preserva as entregas já recebidas. Em seguida você poderá publicar uma atividade substituta.
              </p>
              ${
                !draft.confirmCancelOpen
                  ? `
                    <button
                      type="button"
                      class="btn btn-secondary btn-full"
                      data-action="prompt-cancel-activity"
                      data-activity-id="${esc(activity.id)}"
                    >
                      ${icon("xCircle", 16)}
                      <span>Cancelar atividade</span>
                    </button>
                  `
                  : `
                    ${renderNotice({
                      tone: "warning",
                      title: "Confirmar cancelamento da atividade?",
                      body: "A atividade original ficará com estado Cancelada e não aceitará novos envios.",
                    })}
                    <div class="form-grid-2">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        data-action="dismiss-cancel-activity"
                        data-activity-id="${esc(activity.id)}"
                      >
                        Manter aberta
                      </button>
                      <button
                        type="button"
                        class="btn btn-danger"
                        data-action="confirm-cancel-activity"
                        data-activity-id="${esc(activity.id)}"
                      >
                        Confirmar cancelamento
                      </button>
                    </div>
                  `
              }
            </div>
          `
          : ""
      }

      ${
        activity.status === "Cancelada" && turma.status === "Em andamento"
          ? `
            <div class="card stack-sm">
              ${renderNotice({
                tone: "danger",
                title: "Atividade original Cancelada",
                body: "Envios estão bloqueados nesta atividade. Publique uma atividade substituta com identificação e prazo próprios.",
              })}
              <a
                href="${esc(buildHashUrl(`/turmas/${turma.id}/publicar-atividade`, { origem: activity.id }))}"
                class="btn btn-soft btn-full"
              >
                ${icon("refresh", 16)}
                <span>Publicar atividade substituta</span>
              </a>
            </div>
          `
          : ""
      }
    </section>
  `;
}

function renderStudentActivitySubmission(turma, activity, ownDelivery, allowSubmit, blockReason, draft) {
  const hasDraftFile = Boolean(draft.fileName);

  return `
    ${
      draft.outcome?.type === "success" && ownDelivery
        ? `
          <section class="card card-success stack-sm" role="status" aria-live="polite">
            <div class="row-between">
              ${renderStatusBadge("Entrega recebida")}
              ${renderBadge(`Versão válida V${ownDelivery.versao}`, "success")}
            </div>
            <h3 style="margin:2px 0 0;font-size:1rem;font-weight:800;color:var(--success-text)">
              Entrega recebida com sucesso
            </h3>
            ${renderFileRow(
              ownDelivery.arquivo,
              `${formatClassLabel(turma, false)} · Recebido em ${ownDelivery.recebidoEm}`,
            )}
            <p style="margin:0;font-size:0.78rem;font-weight:700;color:var(--success-text)">
              Esta versão já está visível para o professor em Entregas recebidas.
            </p>
          </section>
        `
        : ownDelivery
          ? `
            <section class="card stack-sm" style="border-color:var(--success-border)">
              <div class="row-between">
                <strong style="font-size:0.88rem;color:var(--success-text)">Entrega válida registrada</strong>
                <span class="row-wrap">
                  ${renderStatusBadge("Entrega recebida")}
                  ${renderBadge(`V${ownDelivery.versao}`, "success")}
                </span>
              </div>
              ${renderFileRow(
                ownDelivery.arquivo,
                `${formatClassLabel(turma, false)} · Horário: ${ownDelivery.recebidoEm}`,
              )}
            </section>
          `
          : ""
    }

    ${
      draft.outcome?.type === "failure"
        ? renderNotice({
            tone: "danger",
            title: "Falha simulada no reenvio",
            body: ownDelivery
              ? `Não foi possível registrar <strong>${esc(draft.outcome.attemptedFile)}</strong>. A versão anterior (<strong>V${ownDelivery.versao} · ${esc(ownDelivery.arquivo)}</strong>, enviada em ${esc(ownDelivery.recebidoEm)}) permanece válida para você e para o professor.`
              : "Falha simulada ao confirmar o envio. Nenhuma entrega foi registrada.",
          })
        : ""
    }

    ${
      !allowSubmit
        ? renderNotice({
            tone: activity.status === "Cancelada" ? "danger" : "warning",
            title:
              activity.status === "Cancelada"
                ? "Envio bloqueado: atividade Cancelada"
                : "Envio bloqueado: prazo encerrado",
            body: esc(blockReason),
          })
        : `
          <section class="card stack-sm">
            ${renderSectionHeader(
              ownDelivery ? "Reenviar trabalho antes do prazo" : "Enviar trabalho (PDF)",
              ownDelivery
                ? "A nova versão só substitui a anterior após confirmar o reenvio"
                : "Selecione o arquivo, revise o anexo e confirme o envio",
            )}

            <label class="dropzone">
              <span class="icon-tile">${icon("upload", 20)}</span>
              <span style="font-size:0.88rem;font-weight:800;color:var(--primary)">
                Selecionar arquivo PDF do dispositivo
              </span>
              <span class="muted-text" style="font-size:0.74rem">
                Formato PDF · a seleção apenas anexa para revisão
              </span>
              <input
                type="file"
                accept=".pdf,application/pdf"
                class="sr-only"
                data-file-input="student-delivery"
                data-activity-id="${esc(activity.id)}"
              />
            </label>

            <div class="stack-xs">
              <span class="field-hint" style="font-weight:700">Ou escolha um PDF fictício de demonstração:</span>
              <div class="row-wrap">
                ${sampleStudentFiles
                  .map(
                    (sample) => `
                      <button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-action="pick-sample-student-file"
                        data-activity-id="${esc(activity.id)}"
                        data-file-name="${esc(sample.name)}"
                        data-file-size="${esc(sample.size)}"
                      >
                        ${icon("fileText", 14)}
                        <span>${esc(sample.name)}</span>
                      </button>
                    `,
                  )
                  .join("")}
              </div>
            </div>

            ${
              hasDraftFile
                ? `
                  <div class="stack-sm" style="margin-top:4px;padding-top:10px;border-top:1px solid var(--border)">
                    <div class="row-between">
                      ${renderBadge("Arquivo anexado", "info", "fileText")}
                      ${renderStatusBadge("Pendente")}
                    </div>
                    ${renderFileRow(
                      draft.fileName,
                      `Revisão do anexo (${draft.fileSize || "1,7 MB"}) · ${formatClassLabel(turma, false)}`,
                    )}
                    ${renderNotice({
                      tone: "warning",
                      title: "Arquivo anexado · Pendente: falta confirmar o envio",
                      body: ownDelivery
                        ? `Enquanto você não confirmar, a versão V${ownDelivery.versao} (${esc(ownDelivery.arquivo)}) continua sendo a única versão válida.`
                        : "Confira o arquivo acima e toque em Confirmar envio para concluir a entrega.",
                    })}
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm"
                      data-action="clear-draft-file"
                      data-activity-id="${esc(activity.id)}"
                    >
                      Remover anexo selecionado
                    </button>
                  </div>
                `
                : ""
            }

            ${
              ownDelivery
                ? `
                  <label class="card card-muted" style="padding:10px 12px;display:flex;align-items:flex-start;gap:9px;cursor:pointer;font-size:0.8rem">
                    <input
                      type="checkbox"
                      style="margin-top:3px;width:17px;height:17px;accent-color:var(--primary)"
                      data-change="toggle-simulate-failure"
                      data-activity-id="${esc(activity.id)}"
                      ${draft.simulateFailure ? "checked" : ""}
                    />
                    <span>
                      <strong>Simular falha de rede no reenvio</strong>
                      <span style="display:block;color:var(--muted);font-size:0.74rem">
                        Demonstra que, em caso de erro, a versão válida anterior (V${ownDelivery.versao}) permanece preservada.
                      </span>
                    </span>
                  </label>
                `
                : ""
            }

            <button
              type="button"
              class="btn btn-primary btn-full"
              data-action="confirm-student-delivery"
              data-activity-id="${esc(activity.id)}"
              ${!hasDraftFile ? "disabled" : ""}
            >
              ${icon("send", 16)}
              <span>${ownDelivery ? "Confirmar reenvio" : "Confirmar envio"}</span>
            </button>
          </section>
        `
    }
  `;
}

export function renderDeliveriesView(state, route, uiState) {
  const guard = guardClassAccess(state, route, uiState, "Entregas recebidas");
  if (guard.blockedHtml) return guard.blockedHtml;
  const { turma } = guard;

  const activity = state.activities.find(
    (a) => a.id === route.params.atividadeId && a.turmaId === turma.id,
  );

  if (!activity) {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Entregas recebidas",
      turma,
      bodyHtml: renderNotice({ tone: "danger", title: "Atividade não localizada" }),
    });
  }

  if (state.user?.role !== "professor") {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Entregas recebidas",
      turma,
      bodyHtml: renderNotice({
        tone: "warning",
        title: "Visão exclusiva do professor",
        body: "Alterne para a conta do Prof. Ricardo Almeida para inspecionar as entregas da turma.",
      }),
    });
  }

  const classDeliveries = state.deliveries.filter((d) => d.atividadeId === activity.id);
  const selectedAluno = route.query.aluno || "";
  const selectedDelivery = selectedAluno
    ? classDeliveries.find((d) => d.aluno === selectedAluno || d.alunoId === selectedAluno)
    : null;

  const bodyHtml = selectedDelivery
    ? `
      <section class="card stack-md">
        <div class="row-between">
          <div>
            <p class="muted-text" style="margin:0;font-weight:700">Discente</p>
            <h2 style="margin:2px 0 0;font-size:1.08rem;font-weight:800">${esc(selectedDelivery.aluno)}</h2>
          </div>
          ${renderStatusBadge("Entrega recebida")}
        </div>

        <div class="card card-success stack-sm">
          <div class="row-between">
            <strong style="font-size:0.82rem;color:var(--success-text);text-transform:uppercase;letter-spacing:0.05em">
              Versão válida atual
            </strong>
            ${renderBadge(`Versão ${selectedDelivery.versao} válida`, "success")}
          </div>
          ${renderFileRow(
            selectedDelivery.arquivo,
            `Tamanho: ${selectedDelivery.tamanho || "1,7 MB"} · Recebido em ${selectedDelivery.recebidoEm}`,
          )}
        </div>

        <div class="stack-xs" style="font-size:0.82rem">
          <div class="row-between">
            <span class="muted-text">Oferta:</span>
            <strong>${esc(formatClassLabel(turma, false))}</strong>
          </div>
          <div class="row-between">
            <span class="muted-text">Atividade:</span>
            <strong>${esc(activity.titulo)} (${esc(activity.status)})</strong>
          </div>
          <div class="row-between">
            <span class="muted-text">Horário do recebimento válido:</span>
            <strong>${esc(selectedDelivery.recebidoEm)}</strong>
          </div>
        </div>
      </section>

      ${renderNotice({
        tone: "info",
        title: "Integridade de versão",
        body: "Somente envios e reenvios confirmados atualizam a versão válida exibida ao docente. Tentativas com falha preservam a versão anterior.",
      })}

      <a
        href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades/${activity.id}/entregas`))}"
        class="btn btn-secondary btn-full"
      >
        ${icon("arrowLeft", 15)}
        <span>Voltar à lista de alunos</span>
      </a>
    `
    : `
      <section class="stack-sm">
        ${renderSectionHeader(
          `Entregas de “${activity.titulo}”`,
          `${classDeliveries.length} ${classDeliveries.length === 1 ? "aluno entregou" : "alunos entregaram"} · Estado da atividade: ${activity.status}`,
        )}

        ${
          classDeliveries.length === 0
            ? renderEmptyState({
                iconName: "clipboardCheck",
                title: "Nenhuma entrega confirmada ainda",
                description: "Assim que um estudante confirmar o envio do PDF, o arquivo válido e o horário aparecerão aqui.",
              })
            : classDeliveries
                .map(
                  (del) => `
                    <a
                      href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades/${activity.id}/entregas`, { aluno: del.aluno }))}"
                      class="card card-interactive"
                    >
                      <div class="row-between">
                        <strong style="font-size:0.93rem">${esc(del.aluno)}</strong>
                        ${renderBadge(`Versão ${del.versao} válida`, "success", "checkCircle")}
                      </div>
                      <div style="margin-top:8px">
                        ${renderFileRow(del.arquivo, `Recebido em ${del.recebidoEm}`)}
                      </div>
                      <div class="row-between" style="margin-top:9px">
                        <span class="muted-text" style="font-size:0.74rem">${esc(formatClassLabel(turma, false))}</span>
                        <span style="font-size:0.77rem;font-weight:800;color:var(--primary)">Ver detalhes ${icon("chevronRight", 15)}</span>
                      </div>
                    </a>
                  `,
                )
                .join("")
        }
      </section>
    `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: selectedDelivery ? "Detalhe da entrega" : "Entregas recebidas",
    subtitle: `${activity.titulo} · ${turma.turma}`,
    turma,
    bodyHtml,
  });
}

export function renderHistoryView(state, route, uiState) {
  const guard = guardClassAccess(state, route, uiState, "Histórico de trabalhos");
  if (guard.blockedHtml) return guard.blockedHtml;
  const { turma } = guard;

  const classActivities = state.activities.filter((a) => a.turmaId === turma.id);
  const myEntries = state.deliveries.filter(
    (d) => d.alunoId === state.user?.id && classActivities.some((a) => a.id === d.atividadeId),
  );

  const bodyHtml = `
    <section class="stack-sm">
      ${renderSectionHeader(
        "Entregas válidas nesta turma",
        `${myEntries.length} ${myEntries.length === 1 ? "registro confirmado" : "registros confirmados"}`,
      )}

      ${
        myEntries.length === 0
          ? renderEmptyState({
              iconName: "history",
              title: "Nenhuma entrega confirmada nesta turma",
              description: "Após confirmar o envio de um trabalho em Atividades, o comprovante com arquivo e horário ficará registrado aqui.",
              actionHtml: `<a href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades`))}" class="btn btn-primary btn-sm">Ir para Atividades</a>`,
            })
          : myEntries
              .map((entry) => {
                const act = classActivities.find((a) => a.id === entry.atividadeId);
                return `
                  <a
                    href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades/${entry.atividadeId}`, { from: "historico" }))}"
                    class="card card-interactive stack-sm"
                  >
                    <div class="row-between">
                      <span class="row-wrap">
                        ${renderStatusBadge("Entrega recebida")}
                        ${act ? renderStatusBadge(act.status) : ""}
                      </span>
                      ${renderBadge(`Versão válida V${entry.versao}`, "info")}
                    </div>

                    <div>
                      <h3 style="margin:4px 0 3px;font-size:0.95rem;font-weight:800">${esc(act?.titulo || "Atividade")}</h3>
                      <p style="margin:0;font-size:0.78rem;font-weight:700;color:var(--primary)">
                        ${esc(formatClassLabel(turma, true))}
                      </p>
                    </div>

                    ${renderFileRow(
                      entry.arquivo,
                      `Horário da entrega válida: ${entry.recebidoEm}`,
                    )}
                  </a>
                `;
              })
              .join("")
      }
    </section>
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Histórico de trabalhos",
    subtitle: formatClassLabel(turma, false),
    turma,
    bodyHtml,
  });
}

const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];
const WEEKDAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function renderCalendarView(state, route, uiState) {
  const guard = guardClassAccess(state, route, uiState, "Calendário");
  if (guard.blockedHtml) return guard.blockedHtml;
  const { turma } = guard;

  const classActivities = state.activities.filter((a) => a.turmaId === turma.id);
  const defaultDate =
    classActivities.find((a) => a.status === "Aberta")?.dataPrazo ||
    classActivities[0]?.dataPrazo ||
    "2026-12-18";

  const selectedDate = /^\d{4}-\d{2}-\d{2}$/.test(route.query.data || "")
    ? route.query.data
    : defaultDate;

  const [yearStr, monthStr, dayStr] = selectedDate.split("-");
  const year = Number(yearStr);
  const monthIndex = Number(monthStr) - 1;
  const selectedDay = Number(dayStr);

  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();

  const activitiesOnDay = classActivities.filter((a) => a.dataPrazo === selectedDate);
  const distinctDeadlineDates = [...new Set(classActivities.map((a) => a.dataPrazo))].sort();

  const cells = [];
  for (let i = 0; i < firstWeekday; i++) {
    cells.push(`<span></span>`);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${yearStr}-${monthStr}-${String(d).padStart(2, "0")}`;
    const hasDeadline = classActivities.some((a) => a.dataPrazo === iso);
    const isSelected = d === selectedDay;
    const href = buildHashUrl(`/turmas/${turma.id}/calendario`, { data: iso });
    cells.push(`
      <a
        href="${esc(href)}"
        class="calendar-day ${hasDeadline ? "has-deadline" : ""} ${isSelected ? "selected" : ""}"
        aria-label="${d} de ${MONTH_NAMES[monthIndex]} de ${year}${hasDeadline ? ", possui prazo de atividade" : ""}"
        aria-current="${isSelected ? "date" : "false"}"
      >
        <span>${d}</span>
        ${hasDeadline ? `<span class="calendar-dot"></span>` : ""}
      </a>
    `);
  }

  const bodyHtml = `
    <section class="card stack-sm">
      <div class="row-between">
        <div>
          <p class="muted-text" style="margin:0;font-weight:700">Prazos da oferta</p>
          <h2 style="margin:2px 0 0;font-size:1.05rem;font-weight:800">
            ${esc(MONTH_NAMES[monthIndex])} de ${year}
          </h2>
        </div>
        <span class="icon-tile">${icon("calendar", 19)}</span>
      </div>

      ${
        distinctDeadlineDates.length > 0
          ? `
            <div class="row-wrap" style="margin-top:2px">
              <span class="field-hint" style="font-weight:700">Atalhos de prazo:</span>
              ${distinctDeadlineDates
                .map((iso) => {
                  const label = iso.split("-").reverse().slice(0, 2).join("/");
                  return `<a href="${esc(buildHashUrl(`/turmas/${turma.id}/calendario`, { data: iso }))}" class="btn ${iso === selectedDate ? "btn-primary" : "btn-soft"} btn-sm">${esc(label)}</a>`;
                })
                .join("")}
            </div>
          `
          : ""
      }

      <div class="calendar-weekdays">
        ${WEEKDAY_LABELS.map((w) => `<span class="calendar-weekday">${w}</span>`).join("")}
      </div>
      <div class="calendar-grid">
        ${cells.join("")}
      </div>
      <p class="field-hint" style="margin:4px 0 0;display:flex;align-items:center;gap:6px">
        <span style="width:8px;height:8px;border-radius:999px;background:var(--primary);display:inline-block"></span>
        <span>Dias destacados possuem entrega cadastrada nesta turma.</span>
      </p>
    </section>

    <section class="stack-sm">
      ${renderSectionHeader(
        `Atividades em ${dayStr}/${monthStr}/${yearStr}`,
        activitiesOnDay.length > 0
          ? `${activitiesOnDay.length} ${activitiesOnDay.length === 1 ? "prazo nesta data" : "prazos nesta data"}`
          : "Nenhum prazo registrado nesta data",
      )}

      ${
        activitiesOnDay.length === 0
          ? renderEmptyState({
              iconName: "calendar",
              title: "Sem entregas neste dia",
              description: "Toque em uma data destacada no calendário para abrir a atividade correspondente.",
            })
          : activitiesOnDay
              .map(
                (act) => `
                  <a
                    href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades/${act.id}`, { from: "calendario", data: selectedDate }))}"
                    class="card card-interactive"
                  >
                    <div class="row-between">
                      <span class="row-wrap">
                        ${renderStatusBadge(act.status)}
                        ${renderBadge(act.tipo, "info")}
                      </span>
                      <span style="color:var(--primary)">${icon("chevronRight", 17)}</span>
                    </div>
                    <h3 style="margin:8px 0 3px;font-size:0.95rem;font-weight:800">${esc(act.titulo)}</h3>
                    <p class="muted-text" style="margin:0">Prazo: ${esc(act.prazo)}</p>
                  </a>
                `,
              )
              .join("")
      }
    </section>
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Calendário",
    subtitle: `${MONTH_NAMES[monthIndex]} ${year} · ${turma.turma}`,
    turma,
    bodyHtml,
  });
}

export function renderClassNotificationsView(state, route, uiState) {
  const guard = guardClassAccess(state, route, uiState, "Notificações da turma");
  if (guard.blockedHtml) return guard.blockedHtml;
  const { turma } = guard;

  const classNotifs = state.notifications.filter((n) => n.turmaId === turma.id);
  const unreadCount = classNotifs.filter((n) => !n.lida).length;

  const bodyHtml = `
    <section class="stack-sm">
      ${renderSectionHeader(
        "Avisos desta turma",
        unreadCount > 0 ? `${unreadCount} não lidos` : "Todos os avisos lidos",
      )}

      ${
        classNotifs.length === 0
          ? renderEmptyState({
              iconName: "bell",
              title: "Sem avisos nesta oferta",
              description: "Publicações de materiais e atividades desta turma geram avisos aqui.",
            })
          : classNotifs
              .map((notif) => {
                const targetHref =
                  notif.destino === "atividade"
                    ? buildHashUrl(`/turmas/${turma.id}/atividades/${notif.destinoId}`, {
                        from: "notificacoes-turma",
                      })
                    : buildHashUrl(`/turmas/${turma.id}/materiais/${notif.destinoId}`, {
                        from: "notificacoes-turma",
                      });
                return `
                  <a
                    href="${esc(targetHref)}"
                    class="card card-interactive"
                    data-action="open-notification"
                    data-notification-id="${esc(notif.id)}"
                  >
                    <div class="row-between">
                      <span class="row-wrap">
                        ${!notif.lida ? renderBadge("Novo", "info") : renderBadge("Lido", "neutral")}
                        <span class="muted-text" style="font-size:0.73rem">${esc(notif.data)}</span>
                      </span>
                      <span style="color:var(--primary)">${icon("chevronRight", 17)}</span>
                    </div>
                    <h3 style="margin:8px 0 4px;font-size:0.92rem;font-weight:800">${esc(notif.titulo)}</h3>
                    <p class="muted-text" style="margin:0">${esc(notif.texto)}</p>
                  </a>
                `;
              })
              .join("")
      }
    </section>

    <a href="${esc(buildHashUrl("/notificacoes", { turma: turma.id }))}" class="btn btn-secondary btn-full">
      ${icon("filter", 15)}
      <span>Filtrar avisos por disciplina (visão geral)</span>
    </a>
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Notificações da turma",
    subtitle: formatClassLabel(turma, false),
    turma,
    bodyHtml,
  });
}
