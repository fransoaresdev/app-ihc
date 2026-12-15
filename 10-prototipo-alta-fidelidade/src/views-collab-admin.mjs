import { sampleProfessorFiles } from "./data.mjs";
import { icon } from "./icons.mjs";
import { buildHashUrl } from "./router.mjs";
import {
  canAccessContribution,
  formatClassLabel,
  isTurmaAccessibleForUser,
} from "./rules.mjs";
import {
  esc,
  renderAppShell,
  renderBadge,
  renderEmptyState,
  renderFileRow,
  renderNotice,
  renderSectionHeader,
  renderStatusBadge,
} from "./ui.mjs";

export function renderInteractionsView(state, route, uiState) {
  const turma = state.turmas.find((t) => t.id === route.params.turmaId);
  if (!turma || !isTurmaAccessibleForUser(turma, state.user)) {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Interações",
      turma,
      bodyHtml: renderNotice({
        tone: "warning",
        title: "Serviços indisponíveis",
        body: "Você precisa de vínculo ativo ou aprovado para acessar as interações desta oferta.",
      }),
    });
  }

  const tab = route.query.aba === "contribuicoes" ? "contribuicoes" : "duvidas";
  const selectedActivityId = route.query.atividade || "";
  const classActivities = state.activities.filter((a) => a.turmaId === turma.id);
  const isReadOnly = turma.status === "Encerrada";
  const isProfessor = state.user?.role === "professor";

  const filteredDoubts = state.doubts.filter(
    (d) =>
      d.turmaId === turma.id &&
      (!selectedActivityId || d.atividadeId === selectedActivityId),
  );

  const visibleContributions = state.contributions.filter((c) =>
    canAccessContribution(c, state.user, turma.id),
  );
  const hiddenGroupCount =
    state.contributions.filter((c) => c.turmaId === turma.id).length - visibleContributions.length;

  const myGroups = [];
  for (const c of visibleContributions) {
    if (!myGroups.some((g) => g.grupoId === c.grupoId)) {
      myGroups.push({ grupoId: c.grupoId, grupo: c.grupo, membros: c.membros });
    }
  }

  const bodyHtml = `
    <div class="tablist" role="tablist" aria-label="Espaços de interação">
      <a
        href="${esc(buildHashUrl(`/turmas/${turma.id}/interacoes`, { aba: "duvidas", atividade: selectedActivityId }))}"
        role="tab"
        aria-selected="${tab === "duvidas" ? "true" : "false"}"
        class="tab-btn ${tab === "duvidas" ? "active" : ""}"
      >
        ${icon("message", 15)}
        <span>Dúvidas (${filteredDoubts.length})</span>
      </a>
      <a
        href="${esc(buildHashUrl(`/turmas/${turma.id}/interacoes`, { aba: "contribuicoes" }))}"
        role="tab"
        aria-selected="${tab === "contribuicoes" ? "true" : "false"}"
        class="tab-btn ${tab === "contribuicoes" ? "active" : ""}"
      >
        ${icon("users", 15)}
        <span>Grupo (${visibleContributions.length})</span>
      </a>
    </div>

    ${
      tab === "duvidas"
        ? renderDoubtsTab({
            turma,
            classActivities,
            selectedActivityId,
            filteredDoubts,
            isReadOnly,
            isProfessor,
            uiState,
          })
        : renderContributionsTab({
            turma,
            classActivities,
            visibleContributions,
            hiddenGroupCount,
            myGroups,
            isReadOnly,
            uiState,
          })
    }
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Interações",
    subtitle: formatClassLabel(turma, false),
    turma,
    bodyHtml,
  });
}

function renderDoubtsTab({
  turma,
  classActivities,
  selectedActivityId,
  filteredDoubts,
  isReadOnly,
  isProfessor,
  uiState,
}) {
  return `
    <section class="stack-sm">
      <div class="field">
        <label class="field-label" for="filter-doubt-activity">
          ${icon("filter", 14)}
          <span>Filtrar dúvidas por atividade</span>
        </label>
        <select
          id="filter-doubt-activity"
          class="select"
          data-change="filter-doubt-activity"
          data-turma-id="${esc(turma.id)}"
        >
          <option value="" ${!selectedActivityId ? "selected" : ""}>Todas as atividades da turma</option>
          ${classActivities
            .map(
              (a) =>
                `<option value="${esc(a.id)}" ${selectedActivityId === a.id ? "selected" : ""}>${esc(a.titulo)}</option>`,
            )
            .join("")}
        </select>
      </div>

      ${
        uiState.flashDoubtSent
          ? renderNotice({
              tone: "success",
              title: "Dúvida registrada na atividade",
              body: "Sua pergunta já aparece vinculada à atividade e pode ser respondida pelo professor.",
            })
          : ""
      }

      ${
        !isProfessor && !isReadOnly && classActivities.length > 0
          ? `
            <details class="card stack-sm" ${uiState.doubtFormOpen ? "open" : ""}>
              <summary style="cursor:pointer;font-weight:800;font-size:0.88rem;color:var(--primary)">
                + Enviar nova dúvida vinculada a uma atividade
              </summary>
              <form id="new-doubt-form" class="stack-sm" style="margin-top:10px" data-turma-id="${esc(turma.id)}">
                <label class="field">
                  <span class="field-label">Atividade relacionada</span>
                  <select name="atividadeId" class="select" required>
                    ${classActivities
                      .map(
                        (a) =>
                          `<option value="${esc(a.id)}" ${selectedActivityId === a.id ? "selected" : ""}>${esc(a.titulo)}</option>`,
                      )
                      .join("")}
                  </select>
                </label>
                <label class="field">
                  <span class="field-label">Pergunta</span>
                  <textarea
                    name="texto"
                    class="textarea"
                    placeholder="Descreva sua dúvida sobre a atividade..."
                    required
                  ></textarea>
                </label>
                <button type="submit" class="btn btn-primary btn-full">
                  ${icon("send", 15)}
                  <span>Publicar dúvida na atividade</span>
                </button>
              </form>
            </details>
          `
          : ""
      }

      ${renderSectionHeader(
        "Perguntas e respostas por atividade",
        `${filteredDoubts.length} ${filteredDoubts.length === 1 ? "dúvida vinculada" : "dúvidas vinculadas"}`,
      )}

      ${
        filteredDoubts.length === 0
          ? renderEmptyState({
              iconName: "message",
              title: "Nenhuma dúvida encontrada",
              description: "As perguntas ficam sempre associadas à atividade correspondente.",
            })
          : filteredDoubts
              .map((d) => {
                const act = classActivities.find((a) => a.id === d.atividadeId);
                return `
                  <article class="card stack-sm">
                    <div class="row-between">
                      ${renderBadge(act?.titulo || "Atividade", "info")}
                      <span class="muted-text" style="font-size:0.72rem">${esc(d.perguntadoEm)}</span>
                    </div>
                    <p style="margin:2px 0 0;font-size:0.78rem;font-weight:800;color:var(--muted)">
                      ${esc(d.autor)} perguntou:
                    </p>
                    <p style="margin:0;font-size:0.89rem;line-height:1.5">${esc(d.texto)}</p>

                    ${
                      d.resposta
                        ? `
                          <div class="card card-muted stack-xs" style="padding:11px;border-left:3px solid var(--primary)">
                            <div class="row-between">
                              <strong style="font-size:0.77rem;color:var(--primary)">
                                Resposta · ${esc(d.respondidoPor || "Docente")}
                              </strong>
                              <span class="muted-text" style="font-size:0.7rem">${esc(d.respondidoEm)}</span>
                            </div>
                            <p style="margin:0;font-size:0.86rem;line-height:1.48">${esc(d.resposta)}</p>
                          </div>
                        `
                        : isProfessor && !isReadOnly
                          ? `
                            <form class="doubt-answer-form stack-xs" data-doubt-id="${esc(d.id)}" style="margin-top:4px;padding-top:9px;border-top:1px solid var(--border)">
                              <label class="field">
                                <span class="field-label" style="font-size:0.79rem">Responder dúvida nesta atividade</span>
                                <textarea
                                  name="resposta"
                                  class="textarea"
                                  style="min-height:76px"
                                  placeholder="Escreva a orientação para a turma..."
                                  required
                                ></textarea>
                              </label>
                              <button type="submit" class="btn btn-primary btn-sm">
                                ${icon("send", 14)}
                                <span>Publicar resposta</span>
                              </button>
                            </form>
                          `
                          : `<div class="row-wrap">${renderStatusBadge("Pendente")}<span class="muted-text" style="font-size:0.74rem">Aguardando resposta docente</span></div>`
                    }
                  </article>
                `;
              })
              .join("")
      }
    </section>
  `;
}

function renderContributionsTab({
  turma,
  classActivities,
  visibleContributions,
  hiddenGroupCount,
  myGroups,
  isReadOnly,
  uiState,
}) {
  const groupActivities = classActivities.filter((a) => a.tipo === "Em grupo");
  const defaultActId = groupActivities[0]?.id || classActivities[0]?.id || "";

  return `
    <section class="stack-sm">
      ${renderNotice({
        tone: "info",
        iconName: "users",
        title: "Visibilidade restrita ao grupo cadastrado",
        body:
          myGroups.length > 0
            ? `Você visualiza somente contribuições de: <strong>${myGroups.map((g) => esc(g.grupo)).join(", ")}</strong>.${hiddenGroupCount > 0 ? ` (${hiddenGroupCount} ${hiddenGroupCount === 1 ? "contribuição de outro grupo permanece oculta" : "contribuições de outros grupos permanecem ocultas"}).` : ""}`
            : "Você não está cadastrado em nenhum grupo com contribuições nesta oferta.",
      })}

      ${
        !isReadOnly && myGroups.length > 0 && defaultActId
          ? `
            <details class="card stack-sm" ${uiState.contribFormOpen ? "open" : ""}>
              <summary style="cursor:pointer;font-weight:800;font-size:0.88rem;color:var(--primary)">
                + Publicar nova contribuição no meu grupo
              </summary>
              <form id="new-contribution-form" class="stack-sm" style="margin-top:10px" data-turma-id="${esc(turma.id)}" data-atividade-id="${esc(defaultActId)}">
                <label class="field">
                  <span class="field-label">Grupo</span>
                  <select name="grupoId" class="select" required>
                    ${myGroups
                      .map((g) => `<option value="${esc(g.grupoId)}">${esc(g.grupo)}</option>`)
                      .join("")}
                  </select>
                </label>
                <label class="field">
                  <span class="field-label">Título da contribuição</span>
                  <input name="titulo" class="input" placeholder="Ex.: Síntese das evidências de cooperação" required />
                </label>
                <label class="field">
                  <span class="field-label">Conteúdo</span>
                  <textarea name="texto" class="textarea" placeholder="Compartilhe sua contribuição com os colegas do grupo..." required></textarea>
                </label>
                <button type="submit" class="btn btn-primary btn-full">
                  ${icon("send", 15)}
                  <span>Publicar contribuição no grupo</span>
                </button>
              </form>
            </details>
          `
          : ""
      }

      ${renderSectionHeader(
        "Contribuições do grupo",
        `${visibleContributions.length} ${visibleContributions.length === 1 ? "discussão visível" : "discussões visíveis"}`,
      )}

      ${
        visibleContributions.length === 0
          ? renderEmptyState({
              iconName: "users",
              title: "Nenhuma contribuição disponível para seu vínculo",
              description: "Apenas alunos e professor cadastrados no grupo acessam suas contribuições.",
            })
          : visibleContributions
              .map((contrib) => {
                const act = classActivities.find((a) => a.id === contrib.atividadeId);
                return `
                  <a
                    href="${esc(buildHashUrl(`/turmas/${turma.id}/interacoes/${contrib.id}`))}"
                    class="card card-interactive stack-xs"
                  >
                    <div class="row-between">
                      <span class="row-wrap">
                        ${renderBadge(contrib.grupo, "info", "users")}
                        ${act ? renderBadge(act.titulo, "neutral") : ""}
                      </span>
                      <span style="color:var(--primary)">${icon("chevronRight", 17)}</span>
                    </div>
                    <h3 style="margin:6px 0 2px;font-size:0.95rem;font-weight:800">${esc(contrib.titulo)}</h3>
                    <p style="margin:0;font-size:0.76rem;font-weight:700;color:var(--primary)">
                      Autoria: ${esc(contrib.autor)} · ${esc(contrib.horario)}
                    </p>
                    <p class="muted-text" style="margin:4px 0 0">${esc(contrib.texto)}</p>
                    <p style="margin:8px 0 0;padding-top:8px;border-top:1px solid var(--border);font-size:0.77rem;font-weight:800;color:var(--primary)">
                      ${contrib.comentarios.length} ${contrib.comentarios.length === 1 ? "comentário" : "comentários"} · Abrir discussão e comentar
                    </p>
                  </a>
                `;
              })
              .join("")
      }
    </section>
  `;
}

export function renderContributionDetailView(state, route, uiState) {
  const turma = state.turmas.find((t) => t.id === route.params.turmaId);
  const contribution = state.contributions.find((c) => c.id === route.params.contribuicaoId);

  if (!turma || !contribution || !canAccessContribution(contribution, state.user, turma.id)) {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Discussão restrita ao grupo",
      turma,
      bodyHtml: renderNotice({
        tone: "warning",
        iconName: "lock",
        title: "Acesso permitido apenas aos membros cadastrados",
        body: "As contribuições e os comentários de grupo são visíveis somente para alunos e professor cadastrados naquele grupo.",
      }),
    });
  }

  const activity = state.activities.find((a) => a.id === contribution.atividadeId);
  const isReadOnly = turma.status === "Encerrada";

  const bodyHtml = `
    <article class="card stack-sm">
      <div class="row-wrap">
        ${renderBadge(contribution.grupo, "info", "users")}
        ${activity ? renderBadge(activity.titulo, "neutral") : ""}
      </div>
      <h2 style="margin:4px 0 0;font-size:1.06rem;font-weight:800">${esc(contribution.titulo)}</h2>
      <p style="margin:0;font-size:0.78rem;font-weight:800;color:var(--primary)">
        Publicado por ${esc(contribution.autor)} · ${esc(contribution.horario)}
      </p>
      <p style="margin:4px 0 0;font-size:0.89rem;line-height:1.58">${esc(contribution.texto)}</p>
      <p class="field-hint" style="margin:4px 0 0;padding-top:8px;border-top:1px solid var(--border)">
        Participantes cadastrados: ${esc(contribution.membros.join(", "))}
      </p>
    </article>

    <section class="stack-sm">
      ${renderSectionHeader(
        "Comentários da discussão",
        `${contribution.comentarios.length} ${contribution.comentarios.length === 1 ? "mensagem registrada" : "mensagens registradas"}`,
      )}

      ${
        uiState.flashCommentSent
          ? renderNotice({
              tone: "success",
              title: "Comentário publicado na discussão",
              body: `Sua mensagem foi registrada com autoria de <strong>${esc(state.user?.name)}</strong>.`,
            })
          : ""
      }

      ${
        contribution.comentarios.length === 0
          ? renderEmptyState({
              iconName: "message",
              title: "Nenhum comentário ainda",
              description: "Inicie a conversa colaborativa sobre esta contribuição do grupo.",
            })
          : contribution.comentarios
              .map(
                (com) => `
                  <div class="card ${com.autor === state.user?.name ? "card-muted" : ""} stack-xs">
                    <div class="row-between">
                      <span class="row-wrap">
                        <strong style="font-size:0.82rem;color:var(--primary)">${esc(com.autor)}</strong>
                        ${com.papel ? renderBadge(com.papel, "neutral") : ""}
                      </span>
                      <span class="muted-text" style="font-size:0.71rem">${esc(com.horario)}</span>
                    </div>
                    <p style="margin:2px 0 0;font-size:0.87rem;line-height:1.5">${esc(com.texto)}</p>
                  </div>
                `,
              )
              .join("")
      }
    </section>

    ${
      isReadOnly
        ? renderNotice({
            tone: "info",
            iconName: "lock",
            title: "Discussão em modo de consulta",
            body: "Esta oferta está encerrada; novos comentários estão desabilitados.",
          })
        : `
          <form id="comment-contribution-form" class="card stack-sm" data-contribution-id="${esc(contribution.id)}">
            <label class="field">
              <span class="field-label">Publicar comentário como ${esc(state.user?.name)}</span>
              <textarea
                id="comment-textarea"
                name="texto"
                class="textarea"
                placeholder="Escreva seu comentário nesta contribuição..."
                required
              ></textarea>
            </label>
            <button type="submit" class="btn btn-primary btn-full">
              ${icon("send", 15)}
              <span>Publicar comentário</span>
            </button>
          </form>
        `
    }
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Discussão do grupo",
    subtitle: `${contribution.grupo} · ${activity?.titulo || ""}`,
    turma,
    bodyHtml,
  });
}

export function renderPublishMaterialView(state, route, uiState) {
  const turma = state.turmas.find((t) => t.id === route.params.turmaId);
  if (!turma || state.user?.role !== "professor") {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Publicar material",
      turma,
      bodyHtml: renderNotice({
        tone: "warning",
        title: "Ação exclusiva do perfil Professor",
        body: "Entre como Prof. Ricardo Almeida para publicar materiais em suas ofertas em andamento.",
      }),
    });
  }

  if (turma.status !== "Em andamento") {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Publicar material",
      turma,
      bodyHtml: renderNotice({
        tone: "warning",
        title: "Turma encerrada (modo de consulta)",
        body: "Não é possível publicar novos materiais em ofertas encerradas.",
      }),
    });
  }

  const draft = uiState.publishMaterialDraft || { titulo: "", arquivo: "", tamanho: "1,4 MB", published: null };

  const bodyHtml = draft.published
    ? `
      <section class="card card-success stack-sm">
        <div class="row-between">
          ${renderBadge("Material publicado", "success", "checkCircle")}
          <span class="muted-text" style="font-size:0.74rem">Notificação enviada à turma</span>
        </div>
        <h2 style="margin:4px 0 0;font-size:1.05rem;font-weight:800;color:var(--success-text)">
          ${esc(draft.published.titulo)}
        </h2>
        ${renderFileRow(
          draft.published.arquivo,
          `${formatClassLabel(turma, false)} · ${draft.published.tamanho}`,
        )}
      </section>
      <a href="${esc(buildHashUrl(`/turmas/${turma.id}/materiais`))}" class="btn btn-primary btn-full">
        Abrir lista de materiais da turma
      </a>
      <button type="button" class="btn btn-secondary btn-full" data-action="reset-publish-material">
        Publicar outro material
      </button>
    `
    : `
      <form id="publish-material-form" class="card stack-md" data-turma-id="${esc(turma.id)}">
        <div class="card card-muted" style="padding:10px 12px">
          <p class="field-hint" style="margin:0;font-weight:700">Turma de publicação</p>
          <p style="margin:2px 0 0;font-size:0.86rem;font-weight:800;color:var(--primary)">
            ${esc(formatClassLabel(turma, true))}
          </p>
        </div>

        <label class="field">
          <span class="field-label">Título do material</span>
          <input
            id="pub-mat-title"
            name="titulo"
            class="input"
            placeholder="Ex.: Roteiro de avaliação semiótica"
            value="${esc(draft.titulo)}"
            data-input="pub-mat-title"
            required
          />
        </label>

        <div class="stack-xs">
          <span class="field-label">Seleção de arquivo</span>
          <label class="dropzone">
            <span class="icon-tile">${icon("upload", 20)}</span>
            <span style="font-size:0.86rem;font-weight:800;color:var(--primary)">Selecionar arquivo do dispositivo</span>
            <span class="muted-text" style="font-size:0.73rem">PDF, DOCX ou PPTX</span>
            <input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" class="sr-only" data-file-input="prof-material" />
          </label>
          <span class="field-hint" style="font-weight:700">Ou selecione um arquivo de demonstração:</span>
          <div class="row-wrap">
            ${sampleProfessorFiles
              .map(
                (f) => `
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    data-action="pick-sample-prof-file"
                    data-file-name="${esc(f.name)}"
                    data-file-size="${esc(f.size)}"
                  >
                    ${icon("fileText", 14)}
                    <span>${esc(f.name)}</span>
                  </button>
                `,
              )
              .join("")}
          </div>
        </div>

        ${
          draft.arquivo
            ? renderFileRow(draft.arquivo, `Pronto para publicação (${draft.tamanho})`)
            : ""
        }

        <button
          type="submit"
          class="btn btn-primary btn-full"
          ${!draft.titulo.trim() || !draft.arquivo ? "disabled" : ""}
        >
          ${icon("check", 16)}
          <span>Confirmar publicação do material</span>
        </button>
      </form>
    `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Publicar material",
    subtitle: formatClassLabel(turma, false),
    turma,
    bodyHtml,
  });
}

export function renderPublishActivityView(state, route, uiState) {
  const turma = state.turmas.find((t) => t.id === route.params.turmaId);
  if (!turma || state.user?.role !== "professor") {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Publicar atividade",
      turma,
      bodyHtml: renderNotice({
        tone: "warning",
        title: "Ação exclusiva do perfil Professor",
        body: "Entre como Prof. Ricardo Almeida para publicar atividades.",
      }),
    });
  }

  if (turma.status !== "Em andamento") {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Publicar atividade",
      turma,
      bodyHtml: renderNotice({
        tone: "warning",
        title: "Turma encerrada",
        body: "Não é possível publicar atividades em turmas encerradas.",
      }),
    });
  }

  const origemId = route.query.origem || "";
  const originalActivity = origemId ? state.activities.find((a) => a.id === origemId) : null;
  const draftKey = origemId || "nova";
  const draft = uiState.publishActivityDraft?.[draftKey] || {
    titulo: originalActivity ? `${originalActivity.titulo} — Atividade substituta` : "",
    instrucoes: originalActivity
      ? `Nova oportunidade referente a “${originalActivity.titulo}”. Quem já confirmou entrega na atividade original pode enviar nesta substituta de forma facultativa durante o novo prazo.`
      : "",
    dataPrazo: "2026-12-22",
    horario: "23:59",
    tipo: originalActivity?.tipo || "Individual",
    published: null,
  };

  const bodyHtml = draft.published
    ? `
      <section class="card card-success stack-sm">
        <div class="row-wrap">
          ${renderStatusBadge("Aberta")}
          ${renderBadge(draft.published.tipo, "info")}
          ${draft.published.substitutaDe ? renderStatusBadge("Substituta") : ""}
        </div>
        <h2 style="margin:4px 0 0;font-size:1.05rem;font-weight:800;color:var(--success-text)">
          ${esc(draft.published.titulo)}
        </h2>
        <p style="margin:0;font-size:0.83rem;color:var(--success-text)">
          Prazo próprio: <strong>${esc(draft.published.prazo)}</strong>
        </p>
        ${
          originalActivity
            ? `<p style="margin:0;font-size:0.78rem;font-weight:700;color:var(--warning-text)">A atividade original (“${esc(originalActivity.titulo)}”) permanece identificada como Cancelada.</p>`
            : ""
        }
      </section>
      <a
        href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades/${draft.published.id}`))}"
        class="btn btn-primary btn-full"
      >
        Abrir atividade publicada
      </a>
      <a href="${esc(buildHashUrl(`/turmas/${turma.id}/atividades`))}" class="btn btn-secondary btn-full">
        Voltar à lista de atividades
      </a>
    `
    : `
      ${
        originalActivity
          ? renderNotice({
              tone: "warning",
              title: "Publicação de atividade substituta",
              body: `A atividade original <strong>${esc(originalActivity.titulo)}</strong> permanece identificada como <strong>Cancelada</strong> com suas entregas preservadas. A nova atividade terá identificação e prazo próprios.`,
            })
          : ""
      }

      <form id="publish-activity-form" class="card stack-md" data-turma-id="${esc(turma.id)}" data-origem-id="${esc(origemId)}">
        <label class="field">
          <span class="field-label">Título da atividade</span>
          <input
            name="titulo"
            class="input"
            placeholder="Ex.: Avaliação de comunicabilidade"
            value="${esc(draft.titulo)}"
            data-input="pub-act-field"
            data-draft-key="${esc(draftKey)}"
            required
          />
        </label>

        <label class="field">
          <span class="field-label">Instruções</span>
          <textarea
            name="instrucoes"
            class="textarea"
            placeholder="Oriente formato de entrega, critérios e escopo..."
            data-input="pub-act-field"
            data-draft-key="${esc(draftKey)}"
            required
          >${esc(draft.instrucoes)}</textarea>
        </label>

        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Data do prazo</span>
            <input
              type="date"
              name="dataPrazo"
              class="input"
              value="${esc(draft.dataPrazo)}"
              data-input="pub-act-field"
              data-draft-key="${esc(draftKey)}"
              required
            />
          </label>
          <label class="field">
            <span class="field-label">Horário</span>
            <input
              type="time"
              name="horario"
              class="input"
              value="${esc(draft.horario)}"
              data-input="pub-act-field"
              data-draft-key="${esc(draftKey)}"
              required
            />
          </label>
        </div>

        <fieldset style="border:none;padding:0;margin:0" class="stack-xs">
          <legend class="field-label" style="margin-bottom:4px">Modalidade da atividade</legend>
          <div class="form-grid-2">
            ${["Individual", "Em grupo"]
              .map(
                (mod) => `
                  <button
                    type="button"
                    class="btn ${draft.tipo === mod ? "btn-soft" : "btn-secondary"}"
                    data-action="select-activity-type"
                    data-draft-key="${esc(draftKey)}"
                    data-activity-type="${esc(mod)}"
                    aria-pressed="${draft.tipo === mod ? "true" : "false"}"
                  >
                    ${icon(mod === "Em grupo" ? "users" : "user", 15)}
                    <span>${esc(mod)}</span>
                  </button>
                `,
              )
              .join("")}
          </div>
        </fieldset>

        <button type="submit" class="btn btn-primary btn-full">
          ${icon(originalActivity ? "refresh" : "plus", 16)}
          <span>${originalActivity ? "Confirmar atividade substituta" : "Confirmar publicação da atividade"}</span>
        </button>
      </form>
    `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: originalActivity ? "Atividade substituta" : "Publicar atividade",
    subtitle: formatClassLabel(turma, false),
    turma,
    bodyHtml,
  });
}

export function renderStudentRequestsView(state, route, uiState) {
  const { user, requests, turmas } = state;
  const ownRequests = requests.filter((r) => r.solicitanteId === user?.id);
  const requestableTurmas = turmas.filter((t) => t.access === "bloqueada");

  const bodyHtml = `
    <section class="stack-sm">
      ${renderSectionHeader(
        "Minhas solicitações de ingresso",
        "A aprovação libera exclusivamente a turma solicitada",
      )}

      ${
        ownRequests.length === 0
          ? renderEmptyState({
              iconName: "clipboard",
              title: "Nenhuma solicitação enviada ainda",
              description: "Solicite ingresso em uma oferta abaixo para acompanhar os estados Pendente, Aprovada ou Recusada.",
            })
          : ownRequests
              .map((req) => {
                const t = turmas.find((item) => item.id === req.turmaId);
                if (!t) return "";
                return `
                  <article class="card stack-sm">
                    <div class="row-between">
                      <div>
                        <h3 style="margin:0;font-size:0.95rem;font-weight:800">${esc(t.disciplina)}</h3>
                        <p style="margin:2px 0 0;font-size:0.79rem;font-weight:700;color:var(--primary)">
                          ${esc(formatClassLabel(t, true))}
                        </p>
                      </div>
                      ${renderStatusBadge(req.status)}
                    </div>

                    <p class="muted-text" style="margin:0">
                      Pedido registrado em ${esc(req.criadaEm)}
                      ${req.decididaEm ? ` · Decisão em ${esc(req.decididaEm)}` : ""}
                    </p>

                    ${
                      req.status === "Aprovada"
                        ? `
                          ${renderNotice({
                            tone: "success",
                            title: "Solicitação Aprovada · Turma liberada",
                            body: `O acesso foi liberado somente para ${esc(formatClassLabel(t, false))}.`,
                          })}
                          <a href="${esc(buildHashUrl(`/turmas/${t.id}`))}" class="btn btn-primary btn-full">
                            Abrir serviços da turma aprovada
                          </a>
                        `
                        : req.status === "Recusada"
                          ? renderNotice({
                              tone: "danger",
                              title: "Solicitação Recusada · Serviços indisponíveis",
                              body: "O pedido não foi aprovado pela administração acadêmica. Os serviços desta turma permanecem bloqueados.",
                            })
                          : renderNotice({
                              tone: "warning",
                              title: "Solicitação Pendente de análise",
                              body: "Enquanto o administrador acadêmico não decidir, os serviços desta turma permanecem indisponíveis.",
                            })
                    }
                  </article>
                `;
              })
              .join("")
      }
    </section>

    ${
      requestableTurmas.length > 0
        ? `
          <section class="stack-sm">
            ${renderSectionHeader("Pedir ingresso em outra oferta", "Ofertas disponíveis para solicitação")}
            ${requestableTurmas
              .map(
                (t) => `
                  <div class="card stack-sm">
                    <div>
                      <h3 style="margin:0;font-size:0.92rem;font-weight:800">${esc(t.disciplina)}</h3>
                      <p class="muted-text" style="margin:3px 0 0">${esc(formatClassLabel(t, true))} · ${esc(t.professor)}</p>
                    </div>
                    <button
                      type="button"
                      class="btn btn-secondary btn-full"
                      data-action="request-class-access"
                      data-turma-id="${esc(t.id)}"
                    >
                      ${icon("send", 15)}
                      <span>Solicitar acesso</span>
                    </button>
                  </div>
                `,
              )
              .join("")}
          </section>
        `
        : ""
    }
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Solicitações de acesso",
    subtitle: "Acompanhe seus pedidos de vínculo por turma",
    bodyHtml,
  });
}

export function renderAdminRequestsListView(state, route, uiState) {
  if (state.user?.role !== "admin") {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Solicitações de acesso",
      bodyHtml: renderNotice({
        tone: "warning",
        title: "Área exclusiva do Administrador Acadêmico",
        body: "Use a conta Ana Paula Ribeiro (Admin) para analisar e decidir solicitações.",
      }),
      explicitBack: null,
    });
  }

  const filterStatus = ["Pendente", "Aprovada", "Recusada"].includes(route.query.status || "")
    ? route.query.status
    : "todas";

  const filtered = state.requests.filter(
    (r) => filterStatus === "todas" || r.status === filterStatus,
  );

  const bodyHtml = `
    <div class="field">
      <label class="field-label" for="admin-status-filter">
        ${icon("filter", 14)}
        <span>Filtrar pedidos por estado</span>
      </label>
      <select id="admin-status-filter" class="select" data-change="filter-admin-requests">
        <option value="todas" ${filterStatus === "todas" ? "selected" : ""}>Todos os estados (${state.requests.length})</option>
        <option value="Pendente" ${filterStatus === "Pendente" ? "selected" : ""}>Pendentes</option>
        <option value="Aprovada" ${filterStatus === "Aprovada" ? "selected" : ""}>Aprovadas</option>
        <option value="Recusada" ${filterStatus === "Recusada" ? "selected" : ""}>Recusadas</option>
      </select>
    </div>

    <section class="stack-sm">
      ${renderSectionHeader(
        "Pedidos de acesso às turmas",
        `${filtered.length} ${filtered.length === 1 ? "solicitação listada" : "solicitações listadas"}`,
      )}

      ${
        filtered.length === 0
          ? renderEmptyState({
              iconName: "clipboardCheck",
              title: "Nenhuma solicitação neste filtro",
              description: "Quando estudantes solicitam ingresso em uma oferta, o pedido aparece aqui com estado Pendente.",
            })
          : filtered
              .map((req) => {
                const t = state.turmas.find((item) => item.id === req.turmaId);
                if (!t) return "";
                return `
                  <a
                    href="${esc(buildHashUrl(`/admin/solicitacoes/${req.id}`, { filtroStatus: filterStatus }))}"
                    class="card card-interactive stack-xs"
                  >
                    <div class="row-between">
                      ${renderStatusBadge(req.status)}
                      <span style="color:var(--primary)">${icon("chevronRight", 17)}</span>
                    </div>
                    <h3 style="margin:6px 0 2px;font-size:0.95rem;font-weight:800">${esc(req.solicitante)}</h3>
                    <p style="margin:0;font-size:0.81rem;font-weight:700;color:var(--primary)">
                      ${esc(t.disciplina)} · ${esc(t.turma)} · ${esc(t.semestre)}
                    </p>
                    <p class="muted-text" style="margin:3px 0 0">Solicitado em ${esc(req.criadaEm)}</p>
                  </a>
                `;
              })
              .join("")
      }
    </section>

    ${renderNotice({
      tone: "info",
      title: "Escopo individual por turma",
      body: "A decisão atualiza imediatamente o percurso discente. Aprovar libera somente a turma solicitada; recusar mantém os serviços indisponíveis.",
    })}
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Solicitações de acesso",
    subtitle: "Administração acadêmica · Vínculos por oferta",
    bodyHtml,
    explicitBack: null,
  });
}

export function renderAdminRequestDetailView(state, route, uiState) {
  if (state.user?.role !== "admin") {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Analisar solicitação",
      bodyHtml: renderNotice({
        tone: "warning",
        title: "Acesso restrito à administração acadêmica",
      }),
    });
  }

  const request = state.requests.find((r) => r.id === route.params.solicitacaoId);
  const turma = state.turmas.find((t) => t.id === request?.turmaId);

  if (!request || !turma) {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Solicitação não encontrada",
      bodyHtml: renderNotice({
        tone: "danger",
        title: "Pedido não localizado",
        body: "Volte à lista de solicitações para selecionar um registro válido.",
      }),
    });
  }

  const bodyHtml = `
    <section class="card stack-md">
      <div class="row-between">
        ${renderStatusBadge(request.status)}
        <span class="muted-text" style="font-size:0.74rem">${esc(request.criadaEm)}</span>
      </div>

      <div style="padding-bottom:12px;border-bottom:1px solid var(--border)" class="row-wrap">
        <span class="icon-tile">${icon("user", 20)}</span>
        <div>
          <p class="muted-text" style="margin:0;font-size:0.74rem;font-weight:700">Solicitante</p>
          <h2 style="margin:2px 0 0;font-size:1.03rem;font-weight:800">${esc(request.solicitante)}</h2>
          <p class="muted-text" style="margin:1px 0 0;font-size:0.75rem">${esc(request.emailSolicitante || "")}</p>
        </div>
      </div>

      <div class="stack-sm" style="font-size:0.86rem">
        <div>
          <span class="muted-text" style="display:block;font-size:0.74rem;font-weight:700">Disciplina</span>
          <strong>${esc(turma.disciplina)}</strong>
        </div>
        <div class="form-grid-2">
          <div>
            <span class="muted-text" style="display:block;font-size:0.74rem;font-weight:700">Turma</span>
            <strong>${esc(turma.turma)}</strong>
          </div>
          <div>
            <span class="muted-text" style="display:block;font-size:0.74rem;font-weight:700">Semestre</span>
            <strong>${esc(turma.semestre)} (${esc(turma.status)})</strong>
          </div>
        </div>
        <div>
          <span class="muted-text" style="display:block;font-size:0.74rem;font-weight:700">Docente responsável</span>
          <strong>${esc(turma.professor)}</strong>
        </div>
      </div>
    </section>

    ${
      request.status === "Pendente"
        ? `
          ${renderNotice({
            tone: "info",
            title: "Decisão administrativa",
            body: `Aprovar liberará exclusivamente <strong>${esc(formatClassLabel(turma, false))}</strong> para ${esc(request.solicitante)}. Recusar manterá os serviços desta oferta bloqueados.`,
          })}
          <div class="form-grid-2">
            <button
              type="button"
              class="btn btn-danger"
              data-action="admin-decide-request"
              data-request-id="${esc(request.id)}"
              data-decision="Recusada"
            >
              ${icon("close", 16)}
              <span>Recusar</span>
            </button>
            <button
              type="button"
              class="btn btn-primary"
              data-action="admin-decide-request"
              data-request-id="${esc(request.id)}"
              data-decision="Aprovada"
            >
              ${icon("check", 16)}
              <span>Aprovar</span>
            </button>
          </div>
        `
        : `
          ${renderNotice({
            tone: request.status === "Aprovada" ? "success" : "danger",
            title:
              request.status === "Aprovada"
                ? "Decisão registrada: Aprovada"
                : "Decisão registrada: Recusada",
            body:
              request.status === "Aprovada"
                ? `Somente a oferta <strong>${esc(formatClassLabel(turma, false))}</strong> foi liberada no percurso discente (decidido em ${esc(request.decididaEm)}).`
                : `O pedido permanece como <strong>Recusada</strong> e os serviços de <strong>${esc(formatClassLabel(turma, false))}</strong> seguem indisponíveis para consulta ou envio.`,
          })}

          <div class="card card-muted stack-xs">
            <p style="margin:0;font-size:0.78rem;font-weight:800">Recurso de apresentação (simulação)</p>
            <p class="muted-text" style="margin:0;font-size:0.74rem">
              Deseja demonstrar também o resultado oposto para esta mesma solicitação?
            </p>
            <div class="row-wrap" style="margin-top:4px">
              ${
                request.status !== "Aprovada"
                  ? `<button type="button" class="btn btn-primary btn-sm" data-action="admin-decide-request" data-request-id="${esc(request.id)}" data-decision="Aprovada">${icon("check", 14)}<span>Alterar para Aprovada</span></button>`
                  : `<button type="button" class="btn btn-danger btn-sm" data-action="admin-decide-request" data-request-id="${esc(request.id)}" data-decision="Recusada">${icon("close", 14)}<span>Alterar para Recusada</span></button>`
              }
              <button type="button" class="btn btn-secondary btn-sm" data-action="admin-decide-request" data-request-id="${esc(request.id)}" data-decision="Pendente">
                Voltar para Pendente
              </button>
            </div>
          </div>
        `
    }

    <a
      href="${esc(buildHashUrl("/admin/solicitacoes", { status: route.query.filtroStatus || "" }))}"
      class="btn btn-secondary btn-full"
    >
      ${icon("arrowLeft", 15)}
      <span>Voltar à lista de solicitações</span>
    </a>
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Analisar solicitação",
    subtitle: `${turma.disciplina} · ${turma.turma}`,
    bodyHtml,
  });
}
