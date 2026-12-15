import { demoAccounts } from "./data.mjs";
import { icon } from "./icons.mjs";
import { buildHashUrl } from "./router.mjs";
import { formatClassLabel, isTurmaAccessibleForUser, matchesTurmaSearch } from "./rules.mjs";
import {
  esc,
  renderAppShell,
  renderBadge,
  renderEmptyState,
  renderNotice,
  renderSectionHeader,
  renderSimToolbar,
  renderStatusBadge,
} from "./ui.mjs";

export function renderLoginView(state, uiState) {
  const showPwd = Boolean(uiState.showPassword);
  return `
    <div class="viewport-stage">
      <div class="mobile-shell">
        ${renderSimToolbar(state)}
        <section class="login-hero">
          <div class="row-between">
            <span class="brand-mark">
              <span class="brand-icon-box">${icon("brand", 19)}</span>
              <span>APP-IHC</span>
            </span>
            <span class="badge" style="background:rgba(255,255,255,0.14);color:#FFFFFF">UEMA · PECS</span>
          </div>
          <p class="header-eyebrow" style="margin-top:18px">Ambiente acadêmico colaborativo</p>
          <h1 style="margin:6px 0 0;font-size:1.62rem;font-weight:800;line-height:1.15;letter-spacing:-0.02em">
            Turmas, entregas e colaboração no celular
          </h1>
          <p class="header-subtitle" style="margin-top:8px">
            Acesse materiais offline, acompanhe prazos e interaja no contexto de cada oferta da UEMA.
          </p>
        </section>

        <main class="login-body">
          <section aria-labelledby="contas-demo-titulo" class="stack-sm">
            <div class="row-between">
              <div>
                <h2 id="contas-demo-titulo" class="section-title">Contas de demonstração</h2>
                <p class="section-detail">Um toque para entrar em cada perfil</p>
              </div>
              ${renderBadge("Dados fictícios", "info")}
            </div>

            <div class="stack-sm">
              ${demoAccounts
                .map((acc) => {
                  const roleIcon =
                    acc.role === "aluno" ? "graduation" : acc.role === "professor" ? "users" : "shield";
                  return `
                    <button type="button" class="demo-account-btn" data-action="demo-login" data-account-id="${esc(acc.id)}">
                      <span class="icon-tile">${icon(roleIcon, 20)}</span>
                      <span style="min-width:0">
                        <span class="row-wrap" style="margin-bottom:3px">
                          <strong style="font-size:0.9rem;color:var(--ink)">${esc(acc.name)}</strong>
                          ${renderBadge(acc.roleLabel, "info")}
                        </span>
                        <span style="display:block;font-size:0.76rem;color:var(--muted);overflow-wrap:anywhere">${esc(acc.detail)}</span>
                        <span style="display:block;margin-top:2px;font-size:0.71rem;color:var(--primary);font-weight:700;overflow-wrap:anywhere">${esc(acc.email)}</span>
                      </span>
                      <span style="color:var(--primary)">${icon("arrowRight", 18)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </section>

          <div class="divider-line">ou entre com e-mail e senha</div>

          <form id="login-form" class="stack-sm" novalidate>
            <label class="field">
              <span class="field-label">E-mail</span>
              <input
                id="login-email"
                name="email"
                type="email"
                class="input"
                autocomplete="username"
                placeholder="nome@uema.br"
                value="${esc(uiState.loginEmail || "")}"
                required
              />
            </label>

            <div class="field">
              <label class="field-label" for="login-password">Senha</label>
              <div style="position:relative;display:flex;align-items:center">
                <input
                  id="login-password"
                  name="password"
                  type="${showPwd ? "text" : "password"}"
                  class="input"
                  style="padding-right:46px"
                  autocomplete="current-password"
                  placeholder="Digite sua senha"
                  value="${esc(uiState.loginPassword || "")}"
                  required
                />
                <button
                  type="button"
                  data-action="toggle-password-visibility"
                  aria-label="${showPwd ? "Ocultar senha" : "Mostrar senha"}"
                  style="position:absolute;right:4px;width:38px;height:38px;border:none;background:transparent;color:var(--muted);cursor:pointer;display:grid;place-items:center;border-radius:8px"
                >
                  ${icon(showPwd ? "eyeOff" : "eye", 18)}
                </button>
              </div>
            </div>

            ${
              uiState.loginError
                ? renderNotice({
                    tone: "danger",
                    title: "Credenciais inválidas",
                    body: esc(uiState.loginError),
                  })
                : ""
            }

            <button type="submit" class="btn btn-primary btn-full">
              <span>Entrar</span>
              ${icon("arrowRight", 17)}
            </button>
          </form>

          <details class="card card-muted" style="padding:11px 13px;font-size:0.77rem">
            <summary style="cursor:pointer;font-weight:800;color:var(--ink)">Credenciais para teste manual de login</summary>
            <div class="stack-xs" style="margin-top:8px;color:var(--muted)">
              ${demoAccounts
                .map(
                  (acc) =>
                    `<div><strong style="color:var(--ink)">${esc(acc.roleLabel)}:</strong> ${esc(acc.email)} · senha: <code>${esc(acc.password)}</code></div>`,
                )
                .join("")}
            </div>
          </details>
        </main>
      </div>
    </div>
  `;
}

export function renderTurmasView(state, route, uiState) {
  const { user, turmas } = state;
  const isProfessor = user?.role === "professor";
  const tab = route.query.aba === "anteriores" ? "anteriores" : "atuais";
  const q = route.query.q || "";
  const hasSearch = q.trim().length > 0;

  const accessibleTurmas = turmas.filter((t) => isTurmaAccessibleForUser(t, user));

  // Quando há busca textual, pesquisa em todas as ofertas acessíveis (atuais e anteriores)
  // para que buscas como "Interação Humano-Computador de 2026.1" ou "2026.1" funcionem de imediato.
  const filteredTurmas = accessibleTurmas.filter((t) => {
    const matchesTab = tab === "anteriores" ? t.status === "Encerrada" : t.status === "Em andamento";
    if (hasSearch) {
      return matchesTurmaSearch(t, q);
    }
    return matchesTab;
  });

  const discoverableTurmas = isProfessor
    ? []
    : turmas.filter((t) => !isTurmaAccessibleForUser(t, user));

  const bodyHtml = `
    <div class="tablist" role="tablist" aria-label="Período das turmas">
      <a
        href="${esc(buildHashUrl("/turmas", { aba: "atuais", q }))}"
        role="tab"
        aria-selected="${tab === "atuais" ? "true" : "false"}"
        class="tab-btn ${tab === "atuais" ? "active" : ""}"
      >
        ${icon("book", 16)}
        <span>Turmas atuais</span>
      </a>
      <a
        href="${esc(buildHashUrl("/turmas", { aba: "anteriores", q }))}"
        role="tab"
        aria-selected="${tab === "anteriores" ? "true" : "false"}"
        class="tab-btn ${tab === "anteriores" ? "active" : ""}"
      >
        ${icon("history", 16)}
        <span>Turmas anteriores</span>
      </a>
    </div>

    <div class="field">
      <label class="field-label" for="turmas-search-input">
        ${icon("search", 15)}
        <span>Buscar por disciplina ou semestre</span>
      </label>
      <input
        id="turmas-search-input"
        type="search"
        class="input"
        placeholder="Ex.: Interação Humano-Computador ou 2026.1"
        value="${esc(q)}"
        data-input="turmas-search"
      />
    </div>

    <section class="stack-sm">
      ${renderSectionHeader(
        hasSearch
          ? "Ofertas encontradas na busca"
          : tab === "atuais"
            ? "Ofertas em andamento"
            : "Ofertas anteriores (modo de consulta)",
        `${filteredTurmas.length} ${filteredTurmas.length === 1 ? "oferta disponível" : "ofertas disponíveis"}`,
        hasSearch
          ? `<a href="${esc(buildHashUrl("/turmas", { aba: tab }))}" class="btn btn-secondary btn-sm">Limpar busca</a>`
          : "",
      )}

      ${
        filteredTurmas.length === 0
          ? renderEmptyState({
              iconName: "search",
              title: "Nenhuma oferta encontrada",
              description: "Tente buscar pelo nome da disciplina (ex.: Interação Humano-Computador) ou pelo semestre (ex.: 2026.1).",
              actionHtml: `<a href="${esc(buildHashUrl("/turmas", { aba: tab }))}" class="btn btn-secondary btn-sm">Limpar filtro</a>`,
            })
          : filteredTurmas
              .map(
                (t) => `
                <a
                  href="${esc(buildHashUrl(`/turmas/${t.id}`, { aba: tab, q }))}"
                  class="card card-interactive"
                  data-action="select-turma-card"
                  data-turma-id="${esc(t.id)}"
                >
                  <div class="row-between">
                    ${renderStatusBadge(t.status)}
                    <span class="badge badge-info">${esc(t.semestre)}</span>
                  </div>
                  <h3 style="margin:10px 0 4px;font-size:0.98rem;font-weight:800;color:var(--ink)">
                    ${esc(t.disciplina)}
                  </h3>
                  <p style="margin:0;font-size:0.81rem;font-weight:700;color:var(--primary)">
                    ${esc(formatClassLabel(t, true))}
                  </p>
                  <p class="muted-text" style="margin:6px 0 0">${esc(t.professor)} · ${esc(t.horarioAula)}</p>
                  <div class="row-between" style="margin-top:11px;padding-top:9px;border-top:1px solid var(--border)">
                    <span style="font-size:0.78rem;font-weight:800;color:var(--primary)">
                      ${t.status === "Encerrada" ? "Consultar acervo e histórico" : "Abrir serviços da turma"}
                    </span>
                    <span style="color:var(--primary)">${icon("arrowRight", 16)}</span>
                  </div>
                </a>
              `,
              )
              .join("")
      }
    </section>

    ${
      !isProfessor
        ? `
          <section class="stack-sm" style="margin-top:6px">
            ${renderSectionHeader(
              "Solicitação de acesso a novas turmas",
              "Peça ingresso e acompanhe a decisão administrativa",
              `<a href="${esc(buildHashUrl("/solicitacoes", { aba: tab, q }))}" class="btn btn-soft btn-sm">Meus pedidos</a>`,
            )}

            ${
              uiState.flashTurmasNotice
                ? renderNotice({
                    tone: "success",
                    title: "Solicitação registrada como Pendente",
                    body: esc(uiState.flashTurmasNotice),
                  })
                : ""
            }

            ${
              discoverableTurmas.length === 0
                ? renderNotice({
                    tone: "success",
                    title: "Todas as turmas ofertadas estão liberadas",
                    body: "Você já possui acesso aprovado a todas as ofertas disponíveis nesta simulação.",
                  })
                : discoverableTurmas
                    .map((t) => {
                      const statusText =
                        t.access === "pendente"
                          ? "Pendente"
                          : t.access === "recusada"
                            ? "Recusada"
                            : "Acesso restrito";
                      return `
                        <div class="card stack-sm">
                          <div class="row-between">
                            <span class="row-wrap">
                              ${icon("lock", 16)}
                              <strong style="font-size:0.82rem;color:var(--muted)">Serviços indisponíveis</strong>
                            </span>
                            ${
                              t.access === "pendente"
                                ? renderStatusBadge("Pendente")
                                : t.access === "recusada"
                                  ? renderStatusBadge("Recusada")
                                  : renderBadge(statusText, "neutral")
                            }
                          </div>
                          <div>
                            <h3 style="margin:0;font-size:0.93rem;font-weight:800">${esc(t.disciplina)}</h3>
                            <p style="margin:3px 0 0;font-size:0.8rem;font-weight:700;color:var(--muted)">
                              ${esc(formatClassLabel(t, true))}
                            </p>
                            <p class="muted-text" style="margin:4px 0 0">${esc(t.professor)}</p>
                          </div>
                          ${
                            t.access === "bloqueada"
                              ? `
                                <button
                                  type="button"
                                  class="btn btn-secondary btn-full"
                                  data-action="request-class-access"
                                  data-turma-id="${esc(t.id)}"
                                >
                                  ${icon("send", 15)}
                                  <span>Solicitar acesso à turma</span>
                                </button>
                              `
                              : t.access === "pendente"
                                ? `
                                  ${renderNotice({
                                    tone: "warning",
                                    title: "Solicitação Pendente",
                                    body: "Aguardando análise do administrador acadêmico. Os serviços da turma permanecem indisponíveis.",
                                  })}
                                  <a href="${esc(buildHashUrl("/solicitacoes", { aba: tab, q }))}" class="btn btn-secondary btn-sm">Acompanhar solicitação</a>
                                `
                                : `
                                  ${renderNotice({
                                    tone: "danger",
                                    title: "Solicitação Recusada",
                                    body: "Seu pedido foi recusado pela administração acadêmica. Os serviços desta turma permanecem indisponíveis.",
                                  })}
                                  <a href="${esc(buildHashUrl("/solicitacoes", { aba: tab, q }))}" class="btn btn-secondary btn-sm">Ver detalhes do status</a>
                                `
                          }
                        </div>
                      `;
                    })
                    .join("")
            }
          </section>
        `
        : ""
    }
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Minhas turmas",
    subtitle: isProfessor
      ? `${user.name} · Selecione uma oferta para gerenciar`
      : `Olá, ${user.name.split(" ")[0]} · Consulte ofertas atuais e anteriores`,
    bodyHtml,
    explicitBack: null,
  });
}

export function renderClassServicesView(state, route, uiState) {
  const { user, turmas, materials, activities, doubts, contributions, deliveries, notifications } = state;
  const turma = turmas.find((t) => t.id === route.params.turmaId);

  if (!turma) {
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Turma não encontrada",
      bodyHtml: renderNotice({
        tone: "danger",
        title: "Oferta não localizada",
        body: "Volte para Minhas turmas e escolha uma oferta válida.",
      }),
    });
  }

  const accessible = isTurmaAccessibleForUser(turma, user);
  const isProfessor = user?.role === "professor";

  if (!accessible) {
    const statusLabel =
      turma.access === "pendente" ? "Pendente" : turma.access === "recusada" ? "Recusada" : "Não solicitado";
    return renderAppShell({
      state,
      route,
      uiState,
      title: "Serviços indisponíveis",
      subtitle: turma.disciplina,
      turma,
      bodyHtml: `
        <div class="stack-md">
          ${renderNotice({
            tone: turma.access === "recusada" ? "danger" : "warning",
            title: `Acesso bloqueado (${statusLabel})`,
            body: "Os serviços desta turma só são liberados após aprovação da solicitação pelo administrador acadêmico.",
          })}
          <a href="#/solicitacoes" class="btn btn-primary btn-full">Acompanhar solicitações de acesso</a>
          <a href="#/turmas" class="btn btn-secondary btn-full">Voltar a Minhas turmas</a>
        </div>
      `,
    });
  }

  const classMaterials = materials.filter((m) => m.turmaId === turma.id);
  const classActivities = activities.filter((a) => a.turmaId === turma.id);
  const openActivitiesCount = classActivities.filter((a) => a.status === "Aberta").length;
  const classDoubts = doubts.filter((d) => d.turmaId === turma.id);
  const myGroupContribs = contributions.filter(
    (c) => c.turmaId === turma.id && c.membros.includes(user.name),
  );
  const myDeliveries = deliveries.filter(
    (d) => d.alunoId === user.id && classActivities.some((a) => a.id === d.atividadeId),
  );
  const unreadClassNotifs = notifications.filter((n) => n.turmaId === turma.id && !n.lida).length;

  const services = [
    {
      href: buildHashUrl(`/turmas/${turma.id}/materiais`),
      iconName: "book",
      title: "Materiais",
      desc: `${classMaterials.length} ${classMaterials.length === 1 ? "arquivo" : "arquivos"} · leitura e cópia offline`,
    },
    {
      href: buildHashUrl(`/turmas/${turma.id}/atividades`),
      iconName: "clipboard",
      title: "Atividades",
      desc: isProfessor
        ? `${classActivities.length} publicadas · entregas e prazos`
        : `${openActivitiesCount} com prazo aberto · envio PDF`,
    },
    {
      href: buildHashUrl(`/turmas/${turma.id}/interacoes`),
      iconName: "message",
      title: "Interações",
      desc: `${classDoubts.length} dúvidas · ${myGroupContribs.length} contribuições no grupo`,
    },
    {
      href: buildHashUrl(`/turmas/${turma.id}/calendario`),
      iconName: "calendar",
      title: "Calendário",
      desc: "Datas com prazo de entrega",
    },
    ...(isProfessor
      ? []
      : [
          {
            href: buildHashUrl(`/turmas/${turma.id}/historico`),
            iconName: "history",
            title: "Histórico de trabalhos",
            desc: `${myDeliveries.length} ${myDeliveries.length === 1 ? "entrega válida" : "entregas válidas"}`,
          },
        ]),
    {
      href: buildHashUrl(`/turmas/${turma.id}/notificacoes`),
      iconName: "bell",
      title: "Notificações",
      desc: unreadClassNotifs > 0 ? `${unreadClassNotifs} não lidas nesta turma` : "Avisos desta oferta",
    },
  ];

  const bodyHtml = `
    ${
      turma.status === "Encerrada"
        ? renderNotice({
            tone: "info",
            iconName: "lock",
            title: "Modo de consulta (turma encerrada)",
            body: `A oferta ${esc(turma.semestre)} está encerrada. Materiais, discussões e histórico permanecem abertos para leitura, sem novos envios ou publicações.`,
          })
        : ""
    }

    <section class="stack-sm">
      ${renderSectionHeader("Serviços da turma", "Navegue mantendo o contexto desta oferta")}
      <div class="services-grid">
        ${services
          .map(
            (srv) => `
              <a href="${esc(srv.href)}" class="card card-interactive service-card">
                <span class="icon-tile">${icon(srv.iconName, 20)}</span>
                <h3 style="margin:11px 0 4px;font-size:0.91rem;font-weight:800;color:var(--ink)">${esc(srv.title)}</h3>
                <p class="muted-text" style="margin:0;font-size:0.75rem">${esc(srv.desc)}</p>
              </a>
            `,
          )
          .join("")}
      </div>
    </section>

    ${
      isProfessor && turma.status === "Em andamento"
        ? `
          <section class="stack-sm" style="margin-top:4px">
            ${renderSectionHeader("Publicação docente", "Disponibilize novos conteúdos para a turma")}
            <a href="${esc(buildHashUrl(`/turmas/${turma.id}/publicar-material`))}" class="btn btn-primary btn-full" style="justify-content:space-between">
              <span class="row-wrap">${icon("upload", 17)}<span>Publicar material</span></span>
              ${icon("plus", 17)}
            </a>
            <a href="${esc(buildHashUrl(`/turmas/${turma.id}/publicar-atividade`))}" class="btn btn-soft btn-full" style="justify-content:space-between">
              <span class="row-wrap">${icon("clipboard", 17)}<span>Publicar atividade</span></span>
              ${icon("plus", 17)}
            </a>
          </section>
        `
        : ""
    }
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Serviços da turma",
    subtitle: formatClassLabel(turma, false),
    turma,
    bodyHtml,
  });
}

export function renderGlobalNotificationsView(state, route, uiState) {
  const { user, turmas } = state;
  const accessibleTurmas = turmas.filter((t) => isTurmaAccessibleForUser(t, user));
  const allowedIds = new Set(accessibleTurmas.map((t) => t.id));
  const allVisible = state.notifications.filter((n) => allowedIds.has(n.turmaId));

  const selectedFilter =
    route.query.turma && allowedIds.has(route.query.turma) ? route.query.turma : "todas";

  const filtered = allVisible.filter(
    (n) => selectedFilter === "todas" || n.turmaId === selectedFilter,
  );

  const bodyHtml = `
    <div class="field">
      <label class="field-label" for="notif-filter-select">
        ${icon("filter", 15)}
        <span>Filtrar avisos por disciplina / oferta</span>
      </label>
      <select id="notif-filter-select" class="select" data-change="filter-global-notifications">
        <option value="todas" ${selectedFilter === "todas" ? "selected" : ""}>Todas as disciplinas acessíveis</option>
        ${accessibleTurmas
          .map(
            (t) => `
              <option value="${esc(t.id)}" ${selectedFilter === t.id ? "selected" : ""}>
                ${esc(formatClassLabel(t, false))}
              </option>
            `,
          )
          .join("")}
      </select>
    </div>

    <section class="stack-sm">
      ${renderSectionHeader(
        selectedFilter === "todas" ? "Avisos das minhas turmas" : "Avisos filtrados por disciplina",
        `${filtered.length} ${filtered.length === 1 ? "notificação" : "notificações"}`,
      )}

      ${
        filtered.length === 0
          ? renderEmptyState({
              iconName: "bell",
              title: "Nenhum aviso para este filtro",
              description: "Escolha outra disciplina para consultar os avisos correspondentes.",
            })
          : filtered
              .map((notif) => {
                const classInfo = turmas.find((t) => t.id === notif.turmaId);
                if (!classInfo) return "";
                const targetHref =
                  notif.destino === "atividade"
                    ? buildHashUrl(`/turmas/${classInfo.id}/atividades/${notif.destinoId}`, {
                        from: "notificacoes-gerais",
                        filtroTurma: selectedFilter,
                      })
                    : buildHashUrl(`/turmas/${classInfo.id}/materiais/${notif.destinoId}`, {
                        from: "notificacoes-gerais",
                        filtroTurma: selectedFilter,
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
                        <span class="muted-text" style="font-size:0.72rem">${esc(notif.data)}</span>
                      </span>
                      <span style="color:var(--primary)">${icon("chevronRight", 17)}</span>
                    </div>
                    <h3 style="margin:8px 0 4px;font-size:0.92rem;font-weight:800">${esc(notif.titulo)}</h3>
                    <p class="muted-text" style="margin:0">${esc(notif.texto)}</p>
                    <p style="margin:9px 0 0;padding-top:8px;border-top:1px solid var(--border);font-size:0.75rem;font-weight:800;color:var(--primary)">
                      ${esc(formatClassLabel(classInfo, true))}
                    </p>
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
    title: "Notificações",
    subtitle: "Filtre avisos por disciplina e abra o conteúdo vinculado",
    bodyHtml,
    explicitBack: null,
  });
}

export function renderAccountView(state, route, uiState) {
  const { user } = state;
  const bodyHtml = `
    <div class="card stack-sm">
      <div class="row-wrap" style="gap:12px">
        <span class="icon-tile" style="width:48px;height:48px">${icon("user", 24)}</span>
        <div style="min-width:0">
          <h2 style="margin:0;font-size:1.03rem;font-weight:800">${esc(user?.name)}</h2>
          <p class="muted-text" style="margin:2px 0 0;overflow-wrap:anywhere">${esc(user?.email)}</p>
        </div>
      </div>
      <div class="row-wrap">
        ${renderBadge(user?.roleLabel || "", "info")}
        ${renderBadge("Demonstração local", "neutral")}
      </div>
      <p class="muted-text" style="margin:0">${esc(user?.program)}</p>
    </div>

    ${renderNotice({
      tone: "info",
      title: "Estado compartilhado entre perfis",
      body: "Entregas confirmadas, publicações docentes, comentários em grupos, cópias offline e decisões administrativas permanecem sincronizados ao alternar entre Aluna, Professor e Administradora.",
    })}

    <section class="card stack-sm">
      <h2 class="section-title">Alternar perfil rapidamente</h2>
      <p class="section-detail" style="margin-top:-4px">Mude de conta mantendo todas as ações realizadas na sessão</p>
      <div class="stack-xs">
        ${demoAccounts
          .map(
            (acc) => `
              <button
                type="button"
                class="btn ${user?.id === acc.id ? "btn-soft" : "btn-secondary"} btn-full"
                style="justify-content:space-between"
                data-action="quick-switch-account"
                data-account-id="${esc(acc.id)}"
              >
                <span>${esc(acc.name)} (${esc(acc.roleLabel)})</span>
                ${user?.id === acc.id ? renderBadge("Ativa", "success") : icon("arrowRight", 16)}
              </button>
            `,
          )
          .join("")}
      </div>
    </section>

    <div class="stack-sm">
      <button type="button" class="btn btn-secondary btn-full" data-action="reset-demo">
        ${icon("refresh", 16)}
        <span>Restaurar dados iniciais da demonstração</span>
      </button>
      ${
        uiState.resetConfirmed
          ? renderNotice({
              tone: "success",
              title: "Demonstração restaurada",
              body: "Todos os dados fictícios voltaram ao estado inicial.",
            })
          : ""
      }
      <button type="button" class="btn btn-danger btn-full" data-action="logout">
        ${icon("logout", 16)}
        <span>Sair da conta</span>
      </button>
    </div>
  `;

  return renderAppShell({
    state,
    route,
    uiState,
    title: "Minha conta",
    subtitle: "Perfil ativo e controles da simulação",
    bodyHtml,
    explicitBack: null,
  });
}
