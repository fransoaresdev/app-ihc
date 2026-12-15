import { renderAppShell, renderEmptyState } from "./ui.mjs";
import {
  renderAccountView,
  renderClassServicesView,
  renderGlobalNotificationsView,
  renderLoginView,
  renderTurmasView,
} from "./views-common.mjs";
import {
  renderActivitiesListView,
  renderActivityDetailView,
  renderCalendarView,
  renderClassNotificationsView,
  renderDeliveriesView,
  renderHistoryView,
  renderMaterialDetailView,
  renderMaterialsListView,
} from "./views-class.mjs";
import {
  renderAdminRequestDetailView,
  renderAdminRequestsListView,
  renderContributionDetailView,
  renderInteractionsView,
  renderPublishActivityView,
  renderPublishMaterialView,
  renderStudentRequestsView,
} from "./views-collab-admin.mjs";

export function renderRoute(state, route, uiState = {}) {
  if (route.name === "login") {
    return renderLoginView(state, uiState);
  }

  switch (route.name) {
    case "turmas":
      return renderTurmasView(state, route, uiState);
    case "solicitacoes-aluno":
      return renderStudentRequestsView(state, route, uiState);
    case "notificacoes-gerais":
      return renderGlobalNotificationsView(state, route, uiState);
    case "conta":
      return renderAccountView(state, route, uiState);
    case "turma-servicos":
      return renderClassServicesView(state, route, uiState);
    case "turma-materiais":
      return renderMaterialsListView(state, route, uiState);
    case "turma-material-detalhe":
      return renderMaterialDetailView(state, route, uiState);
    case "turma-atividades":
      return renderActivitiesListView(state, route, uiState);
    case "turma-atividade-detalhe":
      return renderActivityDetailView(state, route, uiState);
    case "turma-atividade-entregas":
      return renderDeliveriesView(state, route, uiState);
    case "turma-interacoes":
      return renderInteractionsView(state, route, uiState);
    case "turma-contribuicao-detalhe":
      return renderContributionDetailView(state, route, uiState);
    case "turma-calendario":
      return renderCalendarView(state, route, uiState);
    case "turma-historico":
      return renderHistoryView(state, route, uiState);
    case "turma-notificacoes":
      return renderClassNotificationsView(state, route, uiState);
    case "turma-publicar-material":
      return renderPublishMaterialView(state, route, uiState);
    case "turma-publicar-atividade":
      return renderPublishActivityView(state, route, uiState);
    case "admin-solicitacoes":
      return renderAdminRequestsListView(state, route, uiState);
    case "admin-solicitacao-detalhe":
      return renderAdminRequestDetailView(state, route, uiState);
    default:
      return renderAppShell({
        state,
        route,
        uiState,
        title: "Tela não encontrada",
        bodyHtml: renderEmptyState({
          iconName: "alertCircle",
          title: "Rota não localizada",
          description: "O endereço informado não corresponde a uma tela do protótipo APP-IHC.",
          actionHtml: `<a href="${state.user?.role === "admin" ? "#/admin/solicitacoes" : state.user ? "#/turmas" : "#/entrar"}" class="btn btn-primary btn-sm">Voltar ao início</a>`,
        }),
      });
  }
}
