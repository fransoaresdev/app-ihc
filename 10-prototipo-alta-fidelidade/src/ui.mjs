import { demoAccounts } from "./data.mjs";
import { icon } from "./icons.mjs";
import { buildHashUrl, buildSwitchedClassUrl, resolveBackTarget } from "./router.mjs";
import { formatClassLabel, isTurmaAccessibleForUser } from "./rules.mjs";

export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderBadge(text, tone = "neutral", iconName = "") {
  const ic = iconName ? icon(iconName, 13) : "";
  return `<span class="badge badge-${esc(tone)}">${ic}<span>${esc(text)}</span></span>`;
}

export function renderStatusBadge(status) {
  switch (status) {
    case "Em andamento":
    case "Aberta":
    case "Entrega recebida":
    case "Aprovada":
    case "Cópia salva":
      return renderBadge(status, "success", "checkCircle");
    case "Pendente":
    case "Indisponível offline":
    case "Substituta":
      return renderBadge(status, "warning", "clock");
    case "Cancelada":
    case "Recusada":
      return renderBadge(status, "danger", "xCircle");
    case "Encerrada":
    case "Prazo encerrado":
      return renderBadge(status, "neutral", "lock");
    default:
      return renderBadge(status, "info", "info");
  }
}

export function renderNotice({ title, body = "", tone = "info", iconName = "" }) {
  const resolvedIcon =
    iconName ||
    (tone === "success"
      ? "checkCircle"
      : tone === "warning"
        ? "alertCircle"
        : tone === "danger"
          ? "xCircle"
          : "info");
  return `
    <div class="notice notice-${esc(tone)}" role="${tone === "danger" ? "alert" : "status"}">
      <div>${icon(resolvedIcon, 19)}</div>
      <div>
        <p class="notice-title">${esc(title)}</p>
        ${body ? `<div class="notice-body">${body}</div>` : ""}
      </div>
    </div>
  `;
}

export function renderEmptyState({ iconName = "info", title, description, actionHtml = "" }) {
  return `
    <div class="empty-state">
      <div class="icon-tile">${icon(iconName, 22)}</div>
      <p class="section-title" style="margin-top:4px">${esc(title)}</p>
      <p class="muted-text" style="margin:0;max-width:280px">${esc(description)}</p>
      ${actionHtml ? `<div style="margin-top:8px">${actionHtml}</div>` : ""}
    </div>
  `;
}

export function renderLoadingState(label = "Carregando material…") {
  return `
    <div class="loading-state" role="status" aria-live="polite">
      <div class="icon-tile">${icon("loader", 24, "spin")}</div>
      <p class="section-title" style="margin-top:4px">${esc(label)}</p>
      <p class="muted-text" style="margin:0">Carregando conteúdo da turma selecionada…</p>
    </div>
  `;
}

export function renderFileRow(name, detail = "") {
  return `
    <div class="file-row">
      <div class="icon-tile" style="width:36px;height:36px;background:var(--card-bg)">${icon("fileText", 18)}</div>
      <div>
        <p class="file-row-name">${esc(name)}</p>
        ${detail ? `<p class="file-row-meta">${esc(detail)}</p>` : ""}
      </div>
    </div>
  `;
}

export function renderSectionHeader(title, detail = "", actionHtml = "") {
  return `
    <div class="section-header">
      <div>
        <h2 class="section-title">${esc(title)}</h2>
        ${detail ? `<p class="section-detail">${esc(detail)}</p>` : ""}
      </div>
      ${actionHtml || ""}
    </div>
  `;
}

export function renderClassContextCard(turma, user) {
  if (!turma) return "";
  const accessible = isTurmaAccessibleForUser(turma, user);
  const fullId = formatClassLabel(turma, true);
  return `
    <section class="class-context-card" aria-label="Identificação da turma atual">
      <div class="class-context-top">
        <div style="min-width:0">
          <p class="class-context-eyebrow">Oferta em foco</p>
          <p class="class-context-fullid">${esc(fullId)}</p>
        </div>
        ${renderStatusBadge(turma.status)}
      </div>
      <div class="class-context-footer">
        <span class="class-context-prof">
          ${accessible ? esc(turma.professor) : `Acesso: ${esc(turma.access)}`}
        </span>
        <button type="button" class="switch-class-btn" data-action="open-class-switcher">
          ${icon("repeat", 14)}
          <span>Trocar turma</span>
        </button>
      </div>
    </section>
  `;
}

export function renderClassSwitcherModal(state, route, isOpen) {
  if (!isOpen || !state.user) return "";
  const accessibleTurmas = state.turmas.filter((t) => isTurmaAccessibleForUser(t, state.user));
  return `
    <div class="switcher-backdrop" data-action="close-class-switcher-backdrop">
      <div class="switcher-sheet" role="dialog" aria-modal="true" aria-label="Trocar turma">
        <div class="row-between" style="margin-bottom:10px">
          <div>
            <h2 class="section-title">Trocar turma</h2>
            <p class="section-detail">Altera a identificação e o conteúdo exibido</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-action="close-class-switcher">
            ${icon("close", 15)} Fechar
          </button>
        </div>
        <div class="stack-sm">
          ${accessibleTurmas
            .map((t) => {
              const targetHref = buildSwitchedClassUrl(route, t.id);
              const isCurrent = route.params.turmaId === t.id;
              return `
                <a href="${esc(targetHref)}" class="card card-interactive ${isCurrent ? "card-muted" : ""}" data-action="switch-turma-item" data-turma-id="${esc(t.id)}">
                  <div class="row-between">
                    ${renderStatusBadge(t.status)}
                    ${isCurrent ? renderBadge("Atual", "info") : ""}
                  </div>
                  <p style="margin:8px 0 3px;font-size:0.86rem;font-weight:800">${esc(formatClassLabel(t, true))}</p>
                  <p class="muted-text" style="margin:0">${esc(t.professor)}</p>
                </a>
              `;
            })
            .join("")}
          <a href="${esc(buildHashUrl("/turmas"))}" class="btn btn-secondary btn-full" data-action="close-class-switcher">
            Ir para Minhas turmas
          </a>
        </div>
      </div>
    </div>
  `;
}

export function renderSimToolbar(state) {
  const { user, offline } = state;
  return `
    <div class="sim-toolbar" aria-label="Barra rápida da demonstração">
      <div class="sim-toolbar-group">
        <span style="font-weight:800;opacity:0.9">Demo:</span>
        ${demoAccounts
          .map((acc) => {
            const active = user?.id === acc.id;
            const shortLabel = acc.role === "aluno" ? "Aluna" : acc.role === "professor" ? "Professor" : "Admin";
            return `
              <button type="button" class="sim-chip ${active ? "active" : ""}" data-action="quick-switch-account" data-account-id="${esc(acc.id)}" title="Alternar para ${esc(acc.name)}">
                ${esc(shortLabel)}
              </button>
            `;
          })
          .join("")}
      </div>
      <div class="sim-toolbar-group">
        <button type="button" class="sim-chip ${offline ? "active" : ""}" data-action="toggle-offline" aria-pressed="${offline ? "true" : "false"}">
          ${icon(offline ? "wifiOff" : "wifi", 13)}
          <span>${offline ? "Sem conexão" : "Online"}</span>
        </button>
      </div>
    </div>
  `;
}

export function renderAppShell({
  state,
  route,
  uiState,
  title,
  subtitle = "",
  turma = null,
  bodyHtml = "",
  explicitBack = null,
}) {
  const { user } = state;
  if (!user) {
    return `
      <div class="viewport-stage">
        <div class="mobile-shell">
          ${renderSimToolbar(state)}
          <main class="app-main" style="justify-content:center">
            ${renderEmptyState({
              iconName: "lock",
              title: "Sessão não iniciada",
              description: "Escolha uma conta de demonstração ou informe e-mail e senha para navegar.",
              actionHtml: `<a class="btn btn-primary" href="#/entrar">Ir para tela de entrada</a>`,
            })}
          </main>
        </div>
      </div>
    `;
  }

  const homeHref = user.role === "admin" ? "#/admin/solicitacoes" : "#/turmas";
  const backTarget = explicitBack !== undefined && explicitBack !== null ? explicitBack : resolveBackTarget(route);
  const visibleNotifications = state.user ? getUnreadCount(state) : 0;
  const pendingAdminCount = state.requests.filter((r) => r.status === "Pendente").length;

  const isTurmasNav =
    route.name.startsWith("turma") || route.name === "turmas" || route.name === "solicitacoes-aluno";
  const isNotifNav = route.name === "notificacoes-gerais";
  const isContaNav = route.name === "conta";
  const isAdminNav = route.name.startsWith("admin-");

  return `
    <div class="viewport-stage">
      <div class="mobile-shell">
        ${renderSimToolbar(state)}
        <header class="app-header">
          <div class="app-header-top">
            <a href="${homeHref}" class="brand-mark" aria-label="APP-IHC Início">
              <span class="brand-icon-box">${icon("brand", 19)}</span>
              <span>APP-IHC · UEMA</span>
            </a>
            <a href="#/conta" class="profile-pill" aria-label="Conta atual: ${esc(user.name)}">
              <span class="profile-pill-label">${esc(user.roleLabel)}</span>
              <span class="profile-pill-avatar">${icon("user", 15)}</span>
            </a>
          </div>
          ${
            backTarget
              ? `<a href="${esc(backTarget.href)}" class="header-back-link">${icon("arrowLeft", 15)}<span>${esc(backTarget.label)}</span></a>`
              : `<p class="header-eyebrow">Pós-graduação colaborativa · UEMA</p>`
          }
          <h1 class="header-title">${esc(title)}</h1>
          ${subtitle ? `<p class="header-subtitle">${esc(subtitle)}</p>` : ""}
        </header>

        <main class="app-main">
          ${turma ? renderClassContextCard(turma, user) : ""}
          ${bodyHtml}
        </main>

        <nav class="bottom-nav" aria-label="Navegação principal">
          ${
            user.role === "admin"
              ? `
                <div class="bottom-nav-grid cols-2">
                  <a href="#/admin/solicitacoes" class="bottom-nav-item ${isAdminNav ? "active" : ""}">
                    ${icon("clipboardCheck", 19)}
                    <span>Solicitações</span>
                    ${pendingAdminCount > 0 ? `<span class="nav-badge-count">${pendingAdminCount}</span>` : ""}
                  </a>
                  <a href="#/conta" class="bottom-nav-item ${isContaNav ? "active" : ""}">
                    ${icon("user", 19)}
                    <span>Conta</span>
                  </a>
                </div>
              `
              : `
                <div class="bottom-nav-grid cols-3">
                  <a href="#/turmas" class="bottom-nav-item ${isTurmasNav ? "active" : ""}">
                    ${icon("graduation", 19)}
                    <span>Minhas turmas</span>
                  </a>
                  <a href="#/notificacoes" class="bottom-nav-item ${isNotifNav ? "active" : ""}">
                    ${icon("bell", 19)}
                    <span>Notificações</span>
                    ${visibleNotifications > 0 ? `<span class="nav-badge-count">${visibleNotifications}</span>` : ""}
                  </a>
                  <a href="#/conta" class="bottom-nav-item ${isContaNav ? "active" : ""}">
                    ${icon("user", 19)}
                    <span>Conta</span>
                  </a>
                </div>
              `
          }
        </nav>

        ${renderClassSwitcherModal(state, route, uiState.switcherOpen)}
      </div>
    </div>
  `;
}

function getUnreadCount(state) {
  const { user, turmas, notifications } = state;
  if (!user || user.role === "admin") return 0;
  const allowed = new Set(turmas.filter((t) => isTurmaAccessibleForUser(t, user)).map((t) => t.id));
  return notifications.filter((n) => !n.lida && allowed.has(n.turmaId)).length;
}
