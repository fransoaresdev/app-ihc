/* Arquivo gerado automaticamente por build.mjs — Protótipo navegável APP-IHC (UEMA) */
(function () {
  "use strict";

  // --- src/data.mjs ---
// Dados fictícios iniciais do protótipo navegável APP-IHC (UEMA)
const demoAccounts = [
  {
    id: "mariana",
    name: "Mariana Costa",
    email: "mariana.costa@aluno.uema.br",
    password: "aluno123",
    role: "aluno",
    roleLabel: "Aluna",
    program: "Mestrado em Engenharia de Software · PECS/UEMA",
    detail: "Turmas, materiais offline, entregas e colaboração em grupo",
  },
  {
    id: "prof-almeida",
    name: "Prof. Ricardo Almeida",
    email: "ricardo.almeida@uema.br",
    password: "prof123",
    role: "professor",
    roleLabel: "Professor",
    program: "Docente Permanente · PECS/UEMA",
    detail: "Publicação de materiais e atividades, entregas e dúvidas",
  },
  {
    id: "admin-ana",
    name: "Ana Paula Ribeiro",
    email: "secretaria.pecs@uema.br",
    password: "admin123",
    role: "admin",
    roleLabel: "Administradora acadêmica",
    program: "Secretaria Acadêmica de Pós-Graduação · UEMA",
    detail: "Análise e decisão sobre solicitações de acesso às turmas",
  },
];
function createInitialState() {
  return {
    turmas: [
      {
        id: "ihc-a-2026-2",
        disciplina: "Interação Humano-Computador",
        turma: "Turma A",
        semestre: "2026.2",
        status: "Em andamento",
        access: "liberada",
        professor: "Prof. Ricardo Almeida",
        professorId: "prof-almeida",
        horarioAula: "Quartas e sextas · 14h00 às 16h00",
      },
      {
        id: "ihc-b-2026-1",
        disciplina: "Interação Humano-Computador",
        turma: "Turma B",
        semestre: "2026.1",
        status: "Encerrada",
        access: "liberada",
        professor: "Prof. Ricardo Almeida",
        professorId: "prof-almeida",
        horarioAula: "Oferta concluída em julho de 2026",
      },
      {
        id: "sistemas-a-2026-2",
        disciplina: "Sistemas Colaborativos",
        turma: "Turma A",
        semestre: "2026.2",
        status: "Em andamento",
        access: "bloqueada",
        professor: "Profa. Helena Souza",
        professorId: "profa-helena",
        horarioAula: "Terças e quintas · 16h00 às 18h00",
      },
      {
        id: "ubiqua-b-2026-2",
        disciplina: "Computação Ubíqua",
        turma: "Turma B",
        semestre: "2026.2",
        status: "Em andamento",
        access: "bloqueada",
        professor: "Prof. Raimundo Lima",
        professorId: "prof-raimundo",
        horarioAula: "Segundas · 14h00 às 18h00",
      },
    ],

    materials: [
      {
        id: "guia-heuristica-2026-2",
        turmaId: "ihc-a-2026-2",
        titulo: "Guia de análise heurística",
        arquivo: "guia-analise-heuristica-2026-2.pdf",
        formato: "PDF",
        tamanho: "1,8 MB",
        paginas: 6,
        publicadoEm: "05/12/2026",
        descricao:
          "Roteiro prático para inspeção de interfaces mobile segundo as dez heurísticas de usabilidade de Nielsen e a escala de severidade.",
        conteudo: [
          "1. Defina o escopo da inspeção: identifique os fluxos prioritários e o contexto mobile avaliado.",
          "2. Percorra a interface duas vezes: primeiro para compreender o fluxo geral e depois examinando cada elemento de interação e feedback.",
          "3. Registre cada problema com localização na tela, heurística violada, grau de severidade (0 a 4) e recomendação objetiva de correção.",
          "4. Consolide as evidências em um relatório PDF único antes de confirmar o envio na atividade da turma.",
        ],
        savedBy: [],
      },
      {
        id: "slides-modelo-3c",
        turmaId: "ihc-a-2026-2",
        titulo: "Modelo 3C, comunicabilidade e sociabilidade",
        arquivo: "aula-04-modelo-3c-comunicabilidade.pdf",
        formato: "PDF",
        tamanho: "2,4 MB",
        paginas: 18,
        publicadoEm: "08/12/2026",
        descricao:
          "Síntese sobre comunicação, coordenação e cooperação em ambientes acadêmicos colaborativos e visibilidade de autoria.",
        conteudo: [
          "1. Comunicação: trocas orientadas ao entendimento mútuo, com contexto preservado na atividade ou discussão.",
          "2. Coordenação: gestão de prazos, estados explícitos (Pendente, Entrega recebida, Cancelada) e prevenção de conflitos no trabalho coletivo.",
          "3. Cooperação: construção conjunta em espaço compartilhado do grupo, com autoria e histórico visíveis aos participantes.",
        ],
        savedBy: [],
      },
      {
        id: "checklist-contraste-mobile",
        turmaId: "ihc-a-2026-2",
        titulo: "Checklist de acessibilidade e contraste mobile",
        arquivo: "checklist-acessibilidade-wcag.pdf",
        formato: "PDF",
        tamanho: "940 KB",
        paginas: 4,
        publicadoEm: "10/12/2026",
        descricao:
          "Critérios mínimos para telas estreitas: contraste 4,5:1, áreas de toque de 44 px e estados comunicados por texto além da cor.",
        conteudo: [
          "1. Mantenha relação de contraste de pelo menos 4,5:1 para textos comuns sobre cartões, avisos e rótulos.",
          "2. Nunca comunique estados críticos apenas pela cor: exiba sempre o texto correspondente (Pendente, Cancelada, Entrega recebida).",
          "3. Garanta leitura sem rolagem horizontal em telas estreitas de celulares.",
        ],
        savedBy: [],
      },
      {
        id: "guia-anterior-2026-1",
        turmaId: "ihc-b-2026-1",
        titulo: "Guia da disciplina e roteiro de avaliação (2026.1)",
        arquivo: "guia-ihc-turma-b-2026-1.pdf",
        formato: "PDF",
        tamanho: "1,6 MB",
        paginas: 5,
        publicadoEm: "12/03/2026",
        descricao:
          "Guia oficial utilizado na oferta 2026.1 (Turma B). Mantido em modo de consulta permanente após o encerramento do semestre.",
        conteudo: [
          "Oferta de referência: Interação Humano-Computador · Turma B · Semestre 2026.1 (Encerrada).",
          "1. Ementa aplicada em 2026.1: fundamentos de IHC, engenharia semiótica, avaliação heurística e testes com usuários.",
          "2. Critérios de documentação: todo artefato consultado do acervo encerrado preserva a identificação do semestre 2026.1.",
          "3. Observação: esta turma encontra-se encerrada; materiais e histórico permanecem abertos exclusivamente para leitura.",
        ],
        savedBy: [],
      },
      {
        id: "acervo-bibliografia-2026-1",
        turmaId: "ihc-b-2026-1",
        titulo: "Bibliografia comentada de IHC — 2026.1",
        arquivo: "bibliografia-comentada-2026-1.pdf",
        formato: "PDF",
        tamanho: "880 KB",
        paginas: 7,
        publicadoEm: "25/03/2026",
        descricao:
          "Seleção de capítulos de Barbosa & Silva, Preece, Sharp & Rogers e Nielsen utilizados na Turma B em 2026.1.",
        conteudo: [
          "1. Barbosa, S. D. J.; Silva, B. S. Interação Humano-Computador. Elsevier.",
          "2. Preece, J.; Rogers, Y.; Sharp, H. Design de Interação: além da interação humano-computador.",
        ],
        savedBy: [],
      },
      {
        id: "guia-sistemas-colaborativos",
        turmaId: "sistemas-a-2026-2",
        titulo: "Guia de percepção e groupware",
        arquivo: "guia-percepcao-groupware.pdf",
        formato: "PDF",
        tamanho: "1,5 MB",
        paginas: 8,
        publicadoEm: "09/12/2026",
        descricao:
          "Introdução aos mecanismos de percepção (awareness) síncrona e assíncrona em sistemas colaborativos.",
        conteudo: [
          "1. Percepção de espaço de trabalho (workspace awareness): quem fez o quê, onde e quando.",
          "2. Coordenação explícita e implícita em ferramentas colaborativas acadêmicas.",
        ],
        savedBy: [],
      },
    ],

    activities: [
      {
        id: "analise-heuristica",
        turmaId: "ihc-a-2026-2",
        titulo: "Análise heurística",
        prazo: "18/12/2026 às 23h59",
        dataPrazo: "2026-12-18",
        status: "Aberta",
        tipo: "Individual",
        instrucoes:
          "Selecione um fluxo mobile acadêmico, aplique as dez heurísticas de Nielsen com classificação de severidade e envie o relatório consolidado em formato PDF.",
      },
      {
        id: "mapa-colaborativo",
        turmaId: "ihc-a-2026-2",
        titulo: "Mapa de colaboração 3C",
        prazo: "21/12/2026 às 23h59",
        dataPrazo: "2026-12-21",
        status: "Aberta",
        tipo: "Em grupo",
        instrucoes:
          "Em grupo, analisem os mecanismos de comunicação, coordenação e cooperação do estudo de caso. Registrem contribuições na discussão do grupo antes da entrega final em PDF.",
      },
      {
        id: "fichamento-comunicabilidade",
        turmaId: "ihc-a-2026-2",
        titulo: "Fichamento de comunicabilidade",
        prazo: "10/12/2026 às 23h59",
        dataPrazo: "2026-12-10",
        status: "Prazo encerrado",
        tipo: "Individual",
        instrucoes:
          "Síntese crítica sobre rupturas de comunicação na interface. O prazo desta atividade já foi encerrado; envios e reenvios estão bloqueados.",
      },
      {
        id: "avaliacao-interfaces-2026-1",
        turmaId: "ihc-b-2026-1",
        titulo: "Relatório final de avaliação de interfaces",
        prazo: "20/06/2026 às 23h59",
        dataPrazo: "2026-06-20",
        status: "Prazo encerrado",
        tipo: "Individual",
        instrucoes:
          "Atividade concluída na oferta 2026.1. Disponível apenas para consulta de instruções e comprovante no histórico.",
      },
      {
        id: "estudo-groupware",
        turmaId: "sistemas-a-2026-2",
        titulo: "Estudo dirigido de groupware",
        prazo: "23/12/2026 às 23h59",
        dataPrazo: "2026-12-23",
        status: "Aberta",
        tipo: "Individual",
        instrucoes:
          "Compare dois ambientes colaborativos quanto aos mecanismos de percepção de grupo e envie um PDF de até 4 páginas.",
      },
    ],

    deliveries: [
      {
        id: "entrega-joao-heuristica",
        atividadeId: "analise-heuristica",
        alunoId: "joao",
        aluno: "João Pedro Santos",
        arquivo: "analise-heuristica-joao-santos.pdf",
        tamanho: "1,4 MB",
        recebidoEm: "13/12/2026 às 19h18",
        versao: 1,
      },
      {
        id: "entrega-lucas-heuristica",
        atividadeId: "analise-heuristica",
        alunoId: "lucas",
        aluno: "Lucas Alves de Sousa",
        arquivo: "inspecao-heuristica-lucas-v2.pdf",
        tamanho: "2,1 MB",
        recebidoEm: "14/12/2026 às 09h42",
        versao: 2,
      },
      {
        id: "entrega-mariana-fichamento",
        atividadeId: "fichamento-comunicabilidade",
        alunoId: "mariana",
        aluno: "Mariana Costa",
        arquivo: "fichamento-comunicabilidade-mariana.pdf",
        tamanho: "920 KB",
        recebidoEm: "10/12/2026 às 21h15",
        versao: 1,
      },
      {
        id: "entrega-mariana-2026-1",
        atividadeId: "avaliacao-interfaces-2026-1",
        alunoId: "mariana",
        aluno: "Mariana Costa",
        arquivo: "relatorio-avaliacao-portal-2026-1.pdf",
        tamanho: "1,9 MB",
        recebidoEm: "20/06/2026 às 20h47",
        versao: 2,
      },
    ],

    contributions: [
      {
        id: "contrib-lucas-aurora",
        turmaId: "ihc-a-2026-2",
        atividadeId: "mapa-colaborativo",
        grupoId: "grupo-aurora",
        grupo: "Grupo Aurora",
        membros: ["Mariana Costa", "Lucas Alves de Sousa", "Prof. Ricardo Almeida"],
        autor: "Lucas Alves de Sousa",
        horario: "13/12/2026 às 16h30",
        titulo: "Coordenação de prazos e estados no fluxo de entregas",
        texto:
          "Mapeamos como rótulos explícitos (Arquivo anexado, Pendente e Entrega recebida) evitam que integrantes do grupo confundam um rascunho selecionado com uma entrega já confirmada.",
        comentarios: [
          {
            id: "coment-prof-aurora",
            autor: "Prof. Ricardo Almeida",
            papel: "Professor",
            texto:
              "Excelente recorte! Incluam também como a preservação da versão anterior em caso de falha protege a coordenação da entrega.",
            horario: "13/12/2026 às 18h05",
          },
        ],
      },
      {
        id: "contrib-mariana-aurora",
        turmaId: "ihc-a-2026-2",
        atividadeId: "mapa-colaborativo",
        grupoId: "grupo-aurora",
        grupo: "Grupo Aurora",
        membros: ["Mariana Costa", "Lucas Alves de Sousa", "Prof. Ricardo Almeida"],
        autor: "Mariana Costa",
        horario: "14/12/2026 às 08h50",
        titulo: "Percepção de autoria nas discussões por atividade",
        texto:
          "Organizei os exemplos de comunicabilidade mostrando por que dúvidas ficam vinculadas à atividade e discussões ficam restritas aos membros do grupo.",
        comentarios: [],
      },
      {
        id: "contrib-joao-orbita",
        turmaId: "ihc-a-2026-2",
        atividadeId: "mapa-colaborativo",
        grupoId: "grupo-orbita",
        grupo: "Grupo Órbita",
        membros: ["João Pedro Santos", "Delma Rodrigues", "Prof. Ricardo Almeida"],
        autor: "João Pedro Santos",
        horario: "13/12/2026 às 20h10",
        titulo: "Comunicação assíncrona em turmas de pós-graduação",
        texto:
          "Levantamos cenários em que estudantes consultam materiais salvos no deslocamento e retomam a discussão do grupo quando voltam a ter conexão.",
        comentarios: [],
      },
      {
        id: "contrib-estudo-autonomo",
        turmaId: "ihc-a-2026-2",
        atividadeId: "mapa-colaborativo",
        grupoId: "grupo-sintese",
        grupo: "Grupo Síntese (Monitoria discente)",
        membros: ["João Pedro Santos", "Camila Ferreira"],
        autor: "Camila Ferreira",
        horario: "14/12/2026 às 10h00",
        titulo: "Rascunho interno da dupla Síntese",
        texto:
          "Contribuição restrita apenas aos integrantes cadastrados no Grupo Síntese (sem vínculo de Mariana ou do Prof. Ricardo).",
        comentarios: [],
      },
    ],

    doubts: [
      {
        id: "duvida-severidade",
        turmaId: "ihc-a-2026-2",
        atividadeId: "analise-heuristica",
        autor: "Mariana Costa",
        perguntadoEm: "12/12/2026 às 15h20",
        texto: "Precisamos classificar a severidade de 0 a 4 em todas as violações encontradas na inspeção?",
        resposta:
          "Sim, Mariana. Indiquem a nota de severidade conforme o Guia de análise heurística e justifiquem em uma frase o impacto para o usuário.",
        respondidoPor: "Prof. Ricardo Almeida",
        respondidoEm: "12/12/2026 às 17h40",
      },
      {
        id: "duvida-formato-grupo",
        turmaId: "ihc-a-2026-2",
        atividadeId: "mapa-colaborativo",
        autor: "Lucas Alves de Sousa",
        perguntadoEm: "14/12/2026 às 09h15",
        texto: "No Mapa de colaboração 3C, devemos citar ao menos uma contribuição debatida pelo grupo no relatório final?",
        resposta: "",
        respondidoPor: "",
        respondidoEm: "",
      },
      {
        id: "duvida-anterior-2026-1",
        turmaId: "ihc-b-2026-1",
        atividadeId: "avaliacao-interfaces-2026-1",
        autor: "Mariana Costa",
        perguntadoEm: "15/06/2026 às 14h10",
        texto: "O apêndice com as capturas anotadas entra no limite de páginas?",
        resposta: "Não. Os anexos de evidência ficam livres além das páginas principais do relatório.",
        respondidoPor: "Prof. Ricardo Almeida",
        respondidoEm: "15/06/2026 às 16h05",
      },
    ],

    notifications: [
      {
        id: "notif-prazo-heuristica",
        turmaId: "ihc-a-2026-2",
        titulo: "Prazo aberto: Análise heurística",
        texto: "Envie ou atualize seu relatório em PDF até 18/12/2026 às 23h59.",
        data: "Hoje, 08h30",
        destino: "atividade",
        destinoId: "analise-heuristica",
        lida: false,
      },
      {
        id: "notif-material-guia",
        turmaId: "ihc-a-2026-2",
        titulo: "Material de apoio: Guia de análise heurística",
        texto: "Consulte o roteiro de inspeção e salve uma cópia para leitura offline.",
        data: "Ontem, 16h45",
        destino: "material",
        destinoId: "guia-heuristica-2026-2",
        lida: false,
      },
      {
        id: "notif-material-3c",
        turmaId: "ihc-a-2026-2",
        titulo: "Slides publicados: Modelo 3C e comunicabilidade",
        texto: "Material da aula 04 disponível em Interação Humano-Computador · Turma A.",
        data: "12/12/2026",
        destino: "material",
        destinoId: "slides-modelo-3c",
        lida: true,
      },
      {
        id: "notif-acervo-2026-1",
        turmaId: "ihc-b-2026-1",
        titulo: "Acervo 2026.1 disponível para consulta",
        texto: "O Guia da disciplina e seu histórico da Turma B (2026.1) seguem acessíveis para leitura.",
        data: "22/06/2026",
        destino: "material",
        destinoId: "guia-anterior-2026-1",
        lida: true,
      },
      {
        id: "notif-sistemas-boas-vindas",
        turmaId: "sistemas-a-2026-2",
        titulo: "Guia de percepção e groupware publicado",
        texto: "Leitura inicial liberada para estudantes vinculados a Sistemas Colaborativos.",
        data: "Hoje, 09h00",
        destino: "material",
        destinoId: "guia-sistemas-colaborativos",
        lida: false,
      },
    ],

    requests: [
      {
        id: "req-lucas-ubiqua",
        turmaId: "ubiqua-b-2026-2",
        solicitanteId: "lucas",
        solicitante: "Lucas Alves de Sousa",
        emailSolicitante: "lucas.sousa@aluno.uema.br",
        status: "Pendente",
        criadaEm: "13/12/2026 às 17h10",
        decididaEm: "",
        decididaPor: "",
      },
    ],
  };
}
const sampleStudentFiles = [
  { name: "analise-heuristica-mariana-v1.pdf", size: "1,7 MB" },
  { name: "analise-heuristica-mariana-v2-revisada.pdf", size: "2,0 MB" },
  { name: "mapa-3c-grupo-aurora.pdf", size: "1,5 MB" },
];
const sampleProfessorFiles = [
  { name: "roteiro-inspecao-semiotica.pdf", size: "1,3 MB", pages: 6 },
  { name: "estudo-caso-siguema-complementar.pdf", size: "2,1 MB", pages: 12 },
];


  // --- src/rules.mjs ---
// Regras acadêmicas e de domínio do protótipo APP-IHC

const STOP_WORDS = new Set(["de", "da", "do", "das", "dos", "em", "na", "no", "turma", "semestre"]);
function normalizeSearch(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
function formatClassLabel(turma, includeStatus = true) {
  if (!turma) return "";
  const base = `${turma.disciplina} · ${turma.turma} · ${turma.semestre}`;
  return includeStatus ? `${base} · ${turma.status}` : base;
}
function matchesTurmaSearch(turma, rawQuery = "") {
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
function matchesMaterialSearch(material, turmaId, rawQuery = "") {
  if (material.turmaId !== turmaId) return false;
  const normalizedQuery = normalizeSearch(rawQuery);
  if (!normalizedQuery) return true;

  const haystack = normalizeSearch(`${material.titulo} ${material.arquivo} ${material.descricao}`);
  const tokens = normalizedQuery.split(/\s+/).filter((t) => t && !STOP_WORDS.has(t));
  if (tokens.length === 0) return haystack.includes(normalizedQuery);
  return tokens.every((token) => haystack.includes(token));
}
function isTurmaAccessibleForUser(turma, user) {
  if (!turma || !user) return false;
  if (user.role === "professor") {
    return turma.professorId === user.id || turma.professor === user.name;
  }
  if (user.role === "aluno") {
    return turma.access === "liberada" || turma.access === "aprovada";
  }
  return false;
}
function canSubmitActivity(turma, activity) {
  if (!turma || !activity) return false;
  return turma.status === "Em andamento" && activity.status === "Aberta";
}
function getSubmissionBlockReason(turma, activity) {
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
function applyConfirmedSubmission(deliveries, input, shouldFail = false) {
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
function canAccessContribution(contribution, user, turmaId) {
  if (!contribution || !user) return false;
  if (turmaId && contribution.turmaId !== turmaId) return false;
  return contribution.membros.includes(user.name);
}
function resolveMaterialOfflineView(material, userId, offline) {
  const saved = Boolean(userId && material.savedBy.includes(userId));
  if (offline && !saved) {
    return { mode: "unavailable", saved: false };
  }
  if (offline && saved) {
    return { mode: "offline-copy", saved: true };
  }
  return { mode: "online", saved };
}
function applyAdminRequestDecision(turmas, requests, requestId, decision, meta = {}) {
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


  // --- src/store.mjs ---
function formatEventTime(date = new Date()) {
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
function formatDeadlineLabel(isoDate, time = "23:59") {
  const [year, month, day] = String(isoDate).split("-");
  if (!year || !month || !day) return isoDate;
  const [hour = "23", minute = "59"] = String(time).split(":");
  return `${day}/${month}/${year} às ${hour}h${minute}`;
}
function createDemoStore() {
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


  // --- src/theme.mjs ---
// Paleta verde-petróleo clara do APP-IHC com contraste WCAG AA >= 4,5:1 garantido
const themePalette = {
  pageBg: "#EAF2EF",
  appBg: "#FBFDFB",
  cardBg: "#FFFFFF",
  classCardBg: "#F3F9F7",
  surfaceMuted: "#EEF4F2",
  border: "#D2E2DC",
  inputBorder: "#B9CEC7",

  ink: "#172420",
  muted: "#455C54",

  primary: "#14534E",
  primaryHover: "#0E3F3B",
  primaryOnDark: "#FFFFFF",
  primarySoftOnDark: "#D6EFE7",
  primaryAccentBg: "#E0F2EC",

  successBg: "#E6F4EC",
  successBorder: "#B7DFC8",
  successText: "#0F5132",

  warningBg: "#FDF3D7",
  warningBorder: "#EED28A",
  warningText: "#664500",

  dangerBg: "#FCE8EA",
  dangerBorder: "#F1B7BE",
  dangerText: "#842029",
  dangerSolid: "#9E212B",
  dangerOnSolid: "#FFFFFF",

  infoBg: "#E7F3FA",
  infoBorder: "#B8D9EE",
  infoText: "#0D4A6B",

  neutralBg: "#EBF1EF",
  neutralText: "#3B4F48",
};
const contrastPairs = [
  ["Texto principal sobre fundo do app", themePalette.ink, themePalette.appBg],
  ["Texto principal sobre cartão", themePalette.ink, themePalette.cardBg],
  ["Texto secundário sobre fundo do app", themePalette.muted, themePalette.appBg],
  ["Texto secundário sobre superfície suave", themePalette.muted, themePalette.surfaceMuted],
  ["Botão primário verde-petróleo", themePalette.primaryOnDark, themePalette.primary],
  ["Subtítulo no cabeçalho verde-petróleo", themePalette.primarySoftOnDark, themePalette.primary],
  ["Destaque verde-petróleo sobre fundo menta", themePalette.primary, themePalette.primaryAccentBg],
  ["Estado Sucesso / Entrega recebida", themePalette.successText, themePalette.successBg],
  ["Estado Pendente / Aviso", themePalette.warningText, themePalette.warningBg],
  ["Estado Cancelada / Erro / Recusada", themePalette.dangerText, themePalette.dangerBg],
  ["Botão de ação destrutiva", themePalette.dangerOnSolid, themePalette.dangerSolid],
  ["Estado Informativo", themePalette.infoText, themePalette.infoBg],
  ["Estado Neutro / Encerrada", themePalette.neutralText, themePalette.neutralBg],
];
function relativeLuminance(hex) {
  const clean = hex.replace("#", "");
  const channels = [0, 2, 4].map((idx) => {
    const v = parseInt(clean.slice(idx, idx + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
function contrastRatio(fgHex, bgHex) {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}


  // --- src/router.mjs ---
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
function parseHashUrl(rawHash = "#/entrar") {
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
function buildHashUrl(pathname, query = {}) {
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
function resolveBackTarget(route) {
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
function buildSwitchedClassUrl(currentRoute, targetTurmaId) {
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


  // --- src/icons.mjs ---
// Ícones vetoriais leves e acessíveis (estilo Lucide) para o protótipo mobile

const PATHS = {
  brand:
    '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/><path d="m9 9.5 2 2 4-4"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  graduation:
    '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  clipboard:
    '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  clipboardCheck:
    '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  message:
    '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/>',
  calendar:
    '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/>',
  history:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  fileText:
    '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  alertCircle: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  wifiOff:
    '<line x1="2" x2="22" y1="2" y2="22"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 4.17-2.65"/><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76"/><path d="M16.85 11.25a10 10 0 0 1 2.22 1.68"/><path d="M5 13a10 10 0 0 1 5.24-2.76"/><line x1="12" x2="12.01" y1="20" y2="20"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
};
function icon(name, size = 18, extraClass = "") {
  const body = PATHS[name] || PATHS.info;
  return `<svg class="icon ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}


  // --- src/ui.mjs ---
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function renderBadge(text, tone = "neutral", iconName = "") {
  const ic = iconName ? icon(iconName, 13) : "";
  return `<span class="badge badge-${esc(tone)}">${ic}<span>${esc(text)}</span></span>`;
}
function renderStatusBadge(status) {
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
function renderNotice({ title, body = "", tone = "info", iconName = "" }) {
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
function renderEmptyState({ iconName = "info", title, description, actionHtml = "" }) {
  return `
    <div class="empty-state">
      <div class="icon-tile">${icon(iconName, 22)}</div>
      <p class="section-title" style="margin-top:4px">${esc(title)}</p>
      <p class="muted-text" style="margin:0;max-width:280px">${esc(description)}</p>
      ${actionHtml ? `<div style="margin-top:8px">${actionHtml}</div>` : ""}
    </div>
  `;
}
function renderLoadingState(label = "Carregando material…") {
  return `
    <div class="loading-state" role="status" aria-live="polite">
      <div class="icon-tile">${icon("loader", 24, "spin")}</div>
      <p class="section-title" style="margin-top:4px">${esc(label)}</p>
      <p class="muted-text" style="margin:0">Carregando conteúdo da turma selecionada…</p>
    </div>
  `;
}
function renderFileRow(name, detail = "") {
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
function renderSectionHeader(title, detail = "", actionHtml = "") {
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
function renderClassContextCard(turma, user) {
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
function renderClassSwitcherModal(state, route, isOpen) {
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
function renderSimToolbar(state) {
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
function renderAppShell({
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


  // --- src/views-common.mjs ---
function renderLoginView(state, uiState) {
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
function renderTurmasView(state, route, uiState) {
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
function renderClassServicesView(state, route, uiState) {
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
function renderGlobalNotificationsView(state, route, uiState) {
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
function renderAccountView(state, route, uiState) {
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


  // --- src/views-class.mjs ---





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
function renderMaterialsListView(state, route, uiState) {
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
function renderMaterialDetailView(state, route, uiState) {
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
function renderActivitiesListView(state, route, uiState) {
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
function renderActivityDetailView(state, route, uiState) {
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
function renderDeliveriesView(state, route, uiState) {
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
function renderHistoryView(state, route, uiState) {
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
function renderCalendarView(state, route, uiState) {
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
function renderClassNotificationsView(state, route, uiState) {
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


  // --- src/views-collab-admin.mjs ---
function renderInteractionsView(state, route, uiState) {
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
function renderContributionDetailView(state, route, uiState) {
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
function renderPublishMaterialView(state, route, uiState) {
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
function renderPublishActivityView(state, route, uiState) {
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
function renderStudentRequestsView(state, route, uiState) {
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
function renderAdminRequestsListView(state, route, uiState) {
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
function renderAdminRequestDetailView(state, route, uiState) {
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


  // --- src/render.mjs ---
function renderRoute(state, route, uiState = {}) {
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


  // --- src/app.mjs ---
function mountPrototypeApp(rootElement, win = window) {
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


  function boot() {
    var root = document.getElementById("app");
    if (root) {
      window.__APP_IHC__ = mountPrototypeApp(root, window);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
