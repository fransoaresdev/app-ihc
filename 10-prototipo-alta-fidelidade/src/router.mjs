// Roteador hash SPA com correspondência de parâmetros e preservação explícita de retorno

const ROUTE_PATTERNS = [
  { name: "login", pattern: "/entrar" },
  { name: "login-root", pattern: "/" },
  { name: "turmas", pattern: "/turmas" },
  { name: "solicitacoes-aluno", pattern: "/solicitacoes" },
  { name: "notificacoes-gerais", pattern: "/notificacoes" },
  { name: "conta", pattern: "/conta" },
  { name: "admin-solicitacoes", pattern: "/admin/solicitacoes" },
  { name: "admin-solicitacao-detalhe", pattern: "/admin/solicitacoes/:solicitacaoId" },
  { name: "turma-servicos", pattern: "/turmas/:turmaId" },
  { name: "turma-materiais", pattern: "/turmas/:turmaId/materiais" },
  { name: "turma-material-detalhe", pattern: "/turmas/:turmaId/materiais/:materialId" },
  { name: "turma-atividades", pattern: "/turmas/:turmaId/atividades" },
  { name: "turma-atividade-detalhe", pattern: "/turmas/:turmaId/atividades/:atividadeId" },
  { name: "turma-atividade-entregas", pattern: "/turmas/:turmaId/atividades/:atividadeId/entregas" },
  { name: "turma-interacoes", pattern: "/turmas/:turmaId/interacoes" },
  { name: "turma-contribuicao-detalhe", pattern: "/turmas/:turmaId/interacoes/:contribuicaoId" },
  { name: "turma-calendario", pattern: "/turmas/:turmaId/calendario" },
  { name: "turma-historico", pattern: "/turmas/:turmaId/historico" },
  { name: "turma-notificacoes", pattern: "/turmas/:turmaId/notificacoes" },
  { name: "turma-publicar-material", pattern: "/turmas/:turmaId/publicar-material" },
  { name: "turma-publicar-atividade", pattern: "/turmas/:turmaId/publicar-atividade" },
];

export function parseHashUrl(rawHash = "#/entrar") {
  let clean = String(rawHash || "").trim();
  if (clean.startsWith("#")) clean = clean.slice(1);
  if (!clean.startsWith("/")) clean = "/" + clean;

  const qIndex = clean.indexOf("?");
  const pathname = (qIndex >= 0 ? clean.slice(0, qIndex) : clean).replace(/\/+$/, "") || "/";
  const searchStr = qIndex >= 0 ? clean.slice(qIndex + 1) : "";
  const searchParams = new URLSearchParams(searchStr);
  const query = {};
  for (const [k, v] of searchParams.entries()) {
    query[k] = v;
  }

  for (const def of ROUTE_PATTERNS) {
    const defParts = def.pattern.split("/").filter(Boolean);
    const pathParts = pathname.split("/").filter(Boolean);
    if (defParts.length !== pathParts.length) continue;

    const params = {};
    let matched = true;
    for (let i = 0; i < defParts.length; i++) {
      const dp = defParts[i];
      const pp = decodeURIComponent(pathParts[i]);
      if (dp.startsWith(":")) {
        params[dp.slice(1)] = pp;
      } else if (dp !== pp) {
        matched = false;
        break;
      }
    }
    if (matched) {
      return {
        name: def.name === "login-root" ? "login" : def.name,
        pathname,
        params,
        query,
      };
    }
  }

  return { name: "not-found", pathname, params: {}, query };
}

export function buildHashUrl(pathname, query = {}) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null && String(v) !== "") {
      params.set(k, String(v));
    }
  }
  const qs = params.toString();
  return `#${pathname}${qs ? `?${qs}` : ""}`;
}

/**
 * Resolve o destino de retorno preservando o contexto de origem
 * (ex.: dia selecionado no calendário, busca de materiais na mesma turma,
 * filtro de avisos por disciplina ou aba de origem).
 */
export function resolveBackTarget(route) {
  const { name, params, query } = route;
  const turmaId = params.turmaId;

  switch (name) {
    case "solicitacoes-aluno":
      return { href: buildHashUrl("/turmas", { aba: query.aba || "", q: query.q || "" }), label: "Voltar a Minhas turmas" };

    case "turma-servicos":
      return { href: buildHashUrl("/turmas", { aba: query.aba || "", q: query.q || "" }), label: "Minhas turmas" };

    case "turma-materiais":
    case "turma-atividades":
    case "turma-interacoes":
    case "turma-calendario":
    case "turma-historico":
    case "turma-notificacoes":
    case "turma-publicar-material":
      return { href: buildHashUrl(`/turmas/${turmaId}`), label: "Serviços da turma" };

    case "turma-publicar-atividade":
      if (query.origem) {
        return {
          href: buildHashUrl(`/turmas/${turmaId}/atividades/${query.origem}`),
          label: "Voltar à atividade original",
        };
      }
      return { href: buildHashUrl(`/turmas/${turmaId}`), label: "Serviços da turma" };

    case "turma-material-detalhe":
      if (query.from === "notificacoes-gerais") {
        return {
          href: buildHashUrl("/notificacoes", { turma: query.filtroTurma || "" }),
          label: "Voltar aos avisos filtrados",
        };
      }
      if (query.from === "notificacoes-turma") {
        return {
          href: buildHashUrl(`/turmas/${turmaId}/notificacoes`),
          label: "Voltar às notificações da turma",
        };
      }
      return {
        href: buildHashUrl(`/turmas/${turmaId}/materiais`, { q: query.q || "" }),
        label: query.q ? `Voltar aos resultados (“${query.q}”)` : "Voltar aos materiais da turma",
      };

    case "turma-atividade-detalhe":
      if (query.from === "calendario") {
        const dayLabel = query.data ? query.data.split("-").reverse().join("/") : "selecionada";
        return {
          href: buildHashUrl(`/turmas/${turmaId}/calendario`, { data: query.data || "" }),
          label: `Voltar à data ${dayLabel}`,
        };
      }
      if (query.from === "historico") {
        return {
          href: buildHashUrl(`/turmas/${turmaId}/historico`),
          label: "Voltar ao histórico de trabalhos",
        };
      }
      if (query.from === "notificacoes-gerais") {
        return {
          href: buildHashUrl("/notificacoes", { turma: query.filtroTurma || "" }),
          label: "Voltar aos avisos filtrados",
        };
      }
      if (query.from === "notificacoes-turma") {
        return {
          href: buildHashUrl(`/turmas/${turmaId}/notificacoes`),
          label: "Voltar às notificações da turma",
        };
      }
      return {
        href: buildHashUrl(`/turmas/${turmaId}/atividades`),
        label: "Voltar às atividades da turma",
      };

    case "turma-atividade-entregas":
      if (query.aluno) {
        return {
          href: buildHashUrl(`/turmas/${turmaId}/atividades/${params.atividadeId}/entregas`),
          label: "Voltar à lista de entregas",
        };
      }
      return {
        href: buildHashUrl(`/turmas/${turmaId}/atividades/${params.atividadeId}`),
        label: "Voltar à atividade",
      };

    case "turma-contribuicao-detalhe":
      return {
        href: buildHashUrl(`/turmas/${turmaId}/interacoes`, { aba: "contribuicoes" }),
        label: "Voltar às contribuições do grupo",
      };

    case "admin-solicitacao-detalhe":
      return {
        href: buildHashUrl("/admin/solicitacoes", { status: query.filtroStatus || "" }),
        label: "Voltar às solicitações",
      };

    default:
      return null;
  }
}

/**
 * Ao trocar de turma pelo cabeçalho de contexto, mantém o mesmo serviço equivalente
 * (materiais, atividades, interações, calendário, histórico ou notificações),
 * alterando a identificação e os dados exibidos para a nova oferta.
 */
export function buildSwitchedClassUrl(currentRoute, targetTurmaId) {
  switch (currentRoute.name) {
    case "turma-materiais":
    case "turma-material-detalhe":
      return buildHashUrl(`/turmas/${targetTurmaId}/materiais`);
    case "turma-atividades":
    case "turma-atividade-detalhe":
    case "turma-atividade-entregas":
      return buildHashUrl(`/turmas/${targetTurmaId}/atividades`);
    case "turma-interacoes":
    case "turma-contribuicao-detalhe":
      return buildHashUrl(`/turmas/${targetTurmaId}/interacoes`, {
        aba: currentRoute.query.aba || "duvidas",
      });
    case "turma-calendario":
      return buildHashUrl(`/turmas/${targetTurmaId}/calendario`);
    case "turma-historico":
      return buildHashUrl(`/turmas/${targetTurmaId}/historico`);
    case "turma-notificacoes":
      return buildHashUrl(`/turmas/${targetTurmaId}/notificacoes`);
    default:
      return buildHashUrl(`/turmas/${targetTurmaId}`);
  }
}
