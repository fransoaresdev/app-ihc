import assert from "node:assert/strict";
import test from "node:test";

import { createPrototypeServer } from "../server.mjs";
import { renderRoute } from "../src/render.mjs";
import { buildSwitchedClassUrl, parseHashUrl, resolveBackTarget } from "../src/router.mjs";
import { createDemoStore } from "../src/store.mjs";
import { contrastPairs, contrastRatio } from "../src/theme.mjs";

test("Acessibilidade visual • todos os pares de cores atendem contraste >= 4,5:1", () => {
  for (const [label, fg, bg] of contrastPairs) {
    const ratio = contrastRatio(fg, bg);
    assert.ok(
      ratio >= 4.5,
      `Contraste insuficiente em "${label}" (${fg} sobre ${bg}): ${ratio.toFixed(2)}:1`,
    );
  }
});

test("Entrada • exibe três contas de demonstração e mensagem para credenciais inválidas", () => {
  const store = createDemoStore();
  const invalid = store.authenticate("mariana.costa@aluno.uema.br", "senha-incorreta");
  assert.equal(invalid.ok, false);
  assert.match(invalid.error, /Credenciais inválidas/);

  const loginHtml = renderRoute(store.getState(), parseHashUrl("#/entrar"), {
    loginError: invalid.error,
  });
  assert.match(loginHtml, /Mariana Costa/);
  assert.match(loginHtml, /Prof\. Ricardo Almeida/);
  assert.match(loginHtml, /Ana Paula Ribeiro/);
  assert.match(loginHtml, /Credenciais inválidas/);

  const valid = store.authenticate("mariana.costa@aluno.uema.br", "aluno123");
  assert.equal(valid.ok, true);
  assert.equal(valid.account.role, "aluno");
});

test("Cenários 1 e 2 • envio de PDF, revisão pendente, confirmação, reenvio válido, falha preservando versão anterior e conferência docente", () => {
  const store = createDemoStore();
  store.loginWithDemo("mariana");

  // Seleção de anexo antes da confirmação: estado Arquivo anexado + Pendente: falta confirmar o envio
  const routeAct = parseHashUrl("#/turmas/ihc-a-2026-2/atividades/analise-heuristica");
  const preConfirmHtml = renderRoute(store.getState(), routeAct, {
    draftByActivity: {
      "analise-heuristica": {
        fileName: "analise-heuristica-mariana-v1.pdf",
        fileSize: "1,7 MB",
        simulateFailure: false,
        outcome: null,
      },
    },
  });
  assert.match(preConfirmHtml, /Arquivo anexado/);
  assert.match(preConfirmHtml, /Pendente: falta confirmar o envio/);
  assert.equal(
    store.getState().deliveries.some((d) => d.atividadeId === "analise-heuristica" && d.alunoId === "mariana"),
    false,
  );

  // Confirmação do 1º envio (Cenário 1)
  const firstSubmit = store.submitActivityDelivery(
    "analise-heuristica",
    "analise-heuristica-mariana-v1.pdf",
    "1,7 MB",
    false,
  );
  assert.equal(firstSubmit.ok, true);
  assert.equal(firstSubmit.delivery.versao, 1);

  const postConfirmHtml = renderRoute(store.getState(), routeAct, {
    draftByActivity: {
      "analise-heuristica": { fileName: "", outcome: { type: "success" } },
    },
  });
  assert.match(postConfirmHtml, /Entrega recebida/);
  assert.match(postConfirmHtml, /analise-heuristica-mariana-v1\.pdf/);
  assert.match(postConfirmHtml, /Interação Humano-Computador · Turma A · 2026\.2/);

  // Professor localiza a entrega correspondente
  store.loginWithDemo("prof-almeida");
  const profDeliveriesHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/ihc-a-2026-2/atividades/analise-heuristica/entregas?aluno=Mariana%20Costa"),
  );
  assert.match(profDeliveriesHtml, /Mariana Costa/);
  assert.match(profDeliveriesHtml, /analise-heuristica-mariana-v1\.pdf/);
  assert.match(profDeliveriesHtml, /Versão 1 válida/);
  assert.ok(profDeliveriesHtml.includes(firstSubmit.delivery.recebidoEm));

  // Cenário 2: Aluna reenvia antes do prazo -> nova versão V2 válida
  store.loginWithDemo("mariana");
  const secondSubmit = store.submitActivityDelivery(
    "analise-heuristica",
    "analise-heuristica-mariana-v2-revisada.pdf",
    "2,0 MB",
    false,
  );
  assert.equal(secondSubmit.ok, true);
  assert.equal(secondSubmit.delivery.versao, 2);

  // Cenário 2 (falha simulada): tentativa de V3 falha e preserva V2 válida
  const failedThirdSubmit = store.submitActivityDelivery(
    "analise-heuristica",
    "analise-heuristica-mariana-v3-corrompido.pdf",
    "2,1 MB",
    true,
  );
  assert.equal(failedThirdSubmit.ok, false);

  store.loginWithDemo("prof-almeida");
  const profAfterFailHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/ihc-a-2026-2/atividades/analise-heuristica/entregas?aluno=Mariana%20Costa"),
  );
  assert.match(profAfterFailHtml, /analise-heuristica-mariana-v2-revisada\.pdf/);
  assert.match(profAfterFailHtml, /Versão 2 válida/);
  assert.doesNotMatch(profAfterFailHtml, /v3-corrompido/);
});

test("Cancelamento docente e atividade substituta • bloqueia original Cancelada e permite envio facultativo na substituta", () => {
  const store = createDemoStore();
  store.loginWithDemo("mariana");
  store.submitActivityDelivery("analise-heuristica", "entrega-original.pdf", "1,5 MB", false);

  // Professor cancela original e publica substituta
  store.loginWithDemo("prof-almeida");
  assert.equal(store.cancelActivity("analise-heuristica"), true);

  const sub = store.publishActivity({
    turmaId: "ihc-a-2026-2",
    titulo: "Análise heurística — Substituta",
    instrucoes: "Nova entrega com prazo próprio.",
    dataPrazo: "2026-12-23",
    horario: "23:59",
    tipo: "Individual",
    substitutaDe: "analise-heuristica",
  });
  assert.ok(sub?.id);

  // Aluna não pode mais enviar na original Cancelada, mas pode enviar facultativamente na substituta
  store.loginWithDemo("mariana");
  const blockedRes = store.submitActivityDelivery("analise-heuristica", "tentativa-tardia.pdf");
  assert.equal(blockedRes.ok, false);

  const originalCanceledHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/ihc-a-2026-2/atividades/analise-heuristica"),
  );
  assert.match(originalCanceledHtml, /Cancelada/);
  assert.match(originalCanceledHtml, /Envio bloqueado/);

  const substituteHtml = renderRoute(
    store.getState(),
    parseHashUrl(`#/turmas/ihc-a-2026-2/atividades/${sub.id}`),
  );
  assert.match(substituteHtml, /facultativo/i);

  const optionalSubmit = store.submitActivityDelivery(sub.id, "entrega-substituta.pdf", "1,6 MB", false);
  assert.equal(optionalSubmit.ok, true);
});

test("Cenário 3 • busca por Interação Humano-Computador de 2026.1, modo de consulta, leitura com semestre visível e retorno à busca", () => {
  const store = createDemoStore();
  store.loginWithDemo("mariana");

  const searchRoute = parseHashUrl(
    "#/turmas?aba=atuais&q=Intera%C3%A7%C3%A3o%20Humano-Computador%20de%202026.1",
  );
  const turmasHtml = renderRoute(store.getState(), searchRoute);
  assert.match(turmasHtml, /Interação Humano-Computador · Turma B · 2026\.1 · Encerrada/);

  // Busca material restrita à turma 2026.1 e abre o guia
  const matDetailRoute = parseHashUrl(
    "#/turmas/ihc-b-2026-1/materiais/guia-anterior-2026-1?q=Guia",
  );
  const matHtml = renderRoute(store.getState(), matDetailRoute);
  assert.match(matHtml, /Semestre 2026\.1/);
  assert.match(matHtml, /Interação Humano-Computador · Turma B · 2026\.1 · Encerrada/);
  assert.match(matHtml, /Guia da disciplina e roteiro de avaliação \(2026\.1\)/);

  // Retorno preservado para os resultados da busca na mesma turma
  const back = resolveBackTarget(matDetailRoute);
  assert.equal(back.href, "#/turmas/ihc-b-2026-1/materiais?q=Guia");

  // Envio bloqueado em turma encerrada
  const closedSubmit = store.submitActivityDelivery("avaliacao-interfaces-2026-1", "teste.pdf");
  assert.equal(closedSubmit.ok, false);
});

test("Cenário 4 • solicitação de acesso a Sistemas Colaborativos com decisão administrativa recusada e aprovada", () => {
  const store = createDemoStore();
  store.loginWithDemo("mariana");

  const req = store.requestClassAccess("sistemas-a-2026-2");
  assert.ok(req);
  assert.equal(req.status, "Pendente");

  // Enquanto pendente, serviços permanecem indisponíveis
  const pendingClassHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/sistemas-a-2026-2"),
  );
  assert.match(pendingClassHtml, /Serviços indisponíveis/);

  // Administrador recusa primeiro
  store.loginWithDemo("admin-ana");
  store.decideAccessRequest(req.id, "Recusada");

  store.loginWithDemo("mariana");
  const rejectedRequestsHtml = renderRoute(store.getState(), parseHashUrl("#/solicitacoes"));
  assert.match(rejectedRequestsHtml, /Recusada/);
  const rejectedClassHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/sistemas-a-2026-2"),
  );
  assert.match(rejectedClassHtml, /Serviços indisponíveis/);

  // Administrador aprova Sistemas Colaborativos: libera somente a turma solicitada
  store.loginWithDemo("admin-ana");
  store.decideAccessRequest(req.id, "Aprovada");

  store.loginWithDemo("mariana");
  const approvedClassHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/sistemas-a-2026-2"),
  );
  assert.match(approvedClassHtml, /Serviços da turma/);
  assert.match(approvedClassHtml, /Sistemas Colaborativos · Turma A · 2026\.2 · Em andamento/);

  // Outra turma não solicitada/aprovada (Computação Ubíqua) permanece bloqueada
  const otherBlockedHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/ubiqua-b-2026-2"),
  );
  assert.match(otherBlockedHtml, /Serviços indisponíveis/);
});

test("Cenário 5 • comentário em contribuição de colega com autoria e isolamento estrito entre grupos", () => {
  const store = createDemoStore();
  store.loginWithDemo("mariana");

  // Mariana vê Grupo Aurora (Lucas Alves), mas não vê Grupo Órbita nem Grupo Síntese
  const listHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/ihc-a-2026-2/interacoes?aba=contribuicoes"),
  );
  assert.match(listHtml, /Coordenação de prazos e estados no fluxo de entregas/);
  assert.doesNotMatch(listHtml, /Comunicação assíncrona em turmas de pós-graduação/);
  assert.doesNotMatch(listHtml, /Rascunho interno da dupla Síntese/);

  // Acesso direto a grupo do qual Mariana não participa é bloqueado
  const restrictedHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/ihc-a-2026-2/interacoes/contrib-joao-orbita"),
  );
  assert.match(restrictedHtml, /Acesso permitido apenas aos membros cadastrados/);

  // Mariana comenta na contribuição de Lucas Alves
  const comment = store.addContributionComment(
    "contrib-lucas-aurora",
    "Concordo, Lucas! Vou adicionar as capturas do fluxo de confirmação na seção 3.",
  );
  assert.ok(comment);
  assert.equal(comment.autor, "Mariana Costa");

  const discussionHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/ihc-a-2026-2/interacoes/contrib-lucas-aurora"),
  );
  assert.match(discussionHtml, /Mariana Costa/);
  assert.match(discussionHtml, /Vou adicionar as capturas do fluxo de confirmação na seção 3\./);

  // Professor vê grupos nos quais está cadastrado (Aurora e Órbita), mas não Grupo Síntese
  store.loginWithDemo("prof-almeida");
  const profGroupsHtml = renderRoute(
    store.getState(),
    parseHashUrl("#/turmas/ihc-a-2026-2/interacoes?aba=contribuicoes"),
  );
  assert.match(profGroupsHtml, /Grupo Aurora/);
  assert.match(profGroupsHtml, /Grupo Órbita/);
  assert.doesNotMatch(profGroupsHtml, /Rascunho interno da dupla Síntese/);
});

test("Cenário 6 • estado Carregando, leitura de cópia salva sem conexão e aviso em material sem cópia", () => {
  const store = createDemoStore();
  store.loginWithDemo("mariana");

  const savedRoute = parseHashUrl("#/turmas/ihc-a-2026-2/materiais/guia-heuristica-2026-2");
  const unsavedRoute = parseHashUrl("#/turmas/ihc-a-2026-2/materiais/slides-modelo-3c");

  // Verifica estado Carregando explícito
  const loadingHtml = renderRoute(store.getState(), savedRoute, {
    loadingMaterialId: "guia-heuristica-2026-2",
  });
  assert.match(loadingHtml, /Carregando/);

  // Salva o primeiro material online e entra no cenário sem conexão
  assert.equal(store.saveMaterialOffline("guia-heuristica-2026-2"), true);
  store.setOffline(true);

  const offlineSavedHtml = renderRoute(store.getState(), savedRoute);
  assert.match(offlineSavedHtml, /Lendo cópia salva para acesso offline/);
  assert.match(offlineSavedHtml, /Defina o escopo da inspeção/);

  // Segundo material, sem cópia salva, exibe o aviso correspondente
  const offlineMissingHtml = renderRoute(store.getState(), unsavedRoute);
  assert.match(offlineMissingHtml, /Material não disponível offline/);
  assert.doesNotMatch(offlineMissingHtml, /trocas orientadas ao entendimento mútuo/);
});

test("Navegação contextual • retorno do calendário para a data selecionada e Trocar turma", () => {
  const actFromCal = parseHashUrl(
    "#/turmas/ihc-a-2026-2/atividades/mapa-colaborativo?from=calendario&data=2026-12-21",
  );
  const back = resolveBackTarget(actFromCal);
  assert.equal(back.href, "#/turmas/ihc-a-2026-2/calendario?data=2026-12-21");

  const switched = buildSwitchedClassUrl(
    parseHashUrl("#/turmas/ihc-a-2026-2/materiais?q=guia"),
    "ihc-b-2026-1",
  );
  assert.equal(switched, "#/turmas/ihc-b-2026-1/materiais");
});

test("Cobertura de rotas • todas as 19 telas renderizam sem erros nos três perfis e no percurso de avisos e histórico", () => {
  const store = createDemoStore();
  const routesToVerify = [
    "#/entrar",
    "#/turmas",
    "#/turmas?aba=anteriores",
    "#/solicitacoes",
    "#/notificacoes?turma=ihc-a-2026-2",
    "#/conta",
    "#/turmas/ihc-a-2026-2",
    "#/turmas/ihc-b-2026-1",
    "#/turmas/ihc-a-2026-2/materiais?q=guia",
    "#/turmas/ihc-a-2026-2/materiais/guia-heuristica-2026-2?q=guia",
    "#/turmas/ihc-a-2026-2/atividades",
    "#/turmas/ihc-a-2026-2/atividades/analise-heuristica",
    "#/turmas/ihc-a-2026-2/atividades/fichamento-comunicabilidade",
    "#/turmas/ihc-a-2026-2/atividades/analise-heuristica/entregas",
    "#/turmas/ihc-a-2026-2/interacoes?aba=duvidas",
    "#/turmas/ihc-a-2026-2/interacoes?aba=contribuicoes",
    "#/turmas/ihc-a-2026-2/interacoes/contrib-lucas-aurora",
    "#/turmas/ihc-a-2026-2/calendario?data=2026-12-18",
    "#/turmas/ihc-b-2026-1/calendario?data=2026-06-20",
    "#/turmas/ihc-a-2026-2/historico",
    "#/turmas/ihc-a-2026-2/notificacoes",
    "#/turmas/ihc-a-2026-2/publicar-material",
    "#/turmas/ihc-a-2026-2/publicar-atividade",
    "#/admin/solicitacoes",
    "#/admin/solicitacoes/req-lucas-ubiqua",
  ];

  for (const profileId of ["mariana", "prof-almeida", "admin-ana"]) {
    store.loginWithDemo(profileId);
    for (const hash of routesToVerify) {
      const html = renderRoute(store.getState(), parseHashUrl(hash));
      assert.ok(html.length > 200, `HTML vazio na rota ${hash} para ${profileId}`);
      assert.doesNotMatch(html, /undefined|NaN/);
    }
  }
});

test("Servidor estático • entrega index.html, styles.css e app.bundle.js com UTF-8", async () => {
  const server = createPrototypeServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  try {
    const [rHtml, rCss, rJs] = await Promise.all([
      fetch(`http://127.0.0.1:${port}/`),
      fetch(`http://127.0.0.1:${port}/styles.css`),
      fetch(`http://127.0.0.1:${port}/app.bundle.js`),
    ]);
    assert.equal(rHtml.status, 200);
    assert.equal(rCss.status, 200);
    assert.equal(rJs.status, 200);
    assert.match(await rHtml.text(), /lang="pt-BR"/);
    assert.match(await rCss.text(), /--primary:\s*#14534E/);
    assert.match(await rJs.text(), /mountPrototypeApp/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

