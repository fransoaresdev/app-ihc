export type Role = "aluno" | "professor" | "admin";
export type ClassStatus = "Em andamento" | "Encerrada";
export type AccessStatus = "liberada" | "bloqueada" | "pendente" | "aprovada" | "recusada";
export type ActivityStatus = "Aberta" | "Encerrada" | "Cancelada";

export interface DemoAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  detail: string;
}

export interface Turma {
  id: string;
  disciplina: string;
  turma: string;
  semestre: string;
  status: ClassStatus;
  access: AccessStatus;
  professor: string;
}

export interface Material {
  id: string;
  turmaId: string;
  titulo: string;
  arquivo: string;
  tamanho: string;
  paginas: number;
  descricao: string;
  conteudo: string[];
  saved: boolean;
}

export interface Atividade {
  id: string;
  turmaId: string;
  titulo: string;
  prazo: string;
  dataPrazo: string;
  status: ActivityStatus;
  tipo: "Individual" | "Em grupo";
  instrucoes: string;
  substitutaDe?: string;
}

export interface Entrega {
  id: string;
  atividadeId: string;
  aluno: string;
  arquivo: string;
  recebidoEm: string;
  versao: number;
}

export interface Comentario {
  id: string;
  autor: string;
  texto: string;
  horario: string;
}

export interface Contribuicao {
  id: string;
  atividadeId: string;
  grupo: string;
  membros: string[];
  autor: string;
  titulo: string;
  texto: string;
  comentarios: Comentario[];
}

export interface Duvida {
  id: string;
  atividadeId: string;
  autor: string;
  texto: string;
  resposta?: string;
}

export interface Notificacao {
  id: string;
  turmaId: string;
  titulo: string;
  texto: string;
  data: string;
  destino: "atividade" | "material";
  destinoId: string;
  lida: boolean;
}

export interface Solicitacao {
  id: string;
  turmaId: string;
  solicitante: string;
  status: "Pendente" | "Aprovada" | "Recusada";
  criadaEm: string;
}

export const demoAccounts: DemoAccount[] = [
  {
    id: "mariana",
    name: "Mariana Costa",
    email: "mariana@aluno.uema.br",
    password: "aluno123",
    role: "aluno",
    detail: "Consulta, entrega e colaboração",
  },
  {
    id: "prof-almeida",
    name: "Prof. Almeida",
    email: "almeida@uema.br",
    password: "prof123",
    role: "professor",
    detail: "Publicação e acompanhamento",
  },
  {
    id: "admin",
    name: "Ana Ribeiro",
    email: "admin@uema.br",
    password: "admin123",
    role: "admin",
    detail: "Análise de acesso às turmas",
  },
];

export const initialTurmas: Turma[] = [
  {
    id: "ihc-a-2026-2",
    disciplina: "Interação Humano-Computador",
    turma: "Turma A",
    semestre: "2026.2",
    status: "Em andamento",
    access: "liberada",
    professor: "Prof. Almeida",
  },
  {
    id: "ihc-b-2026-1",
    disciplina: "Interação Humano-Computador",
    turma: "Turma B",
    semestre: "2026.1",
    status: "Encerrada",
    access: "liberada",
    professor: "Prof. Almeida",
  },
  {
    id: "sistemas-a-2026-2",
    disciplina: "Sistemas Colaborativos",
    turma: "Turma A",
    semestre: "2026.2",
    status: "Em andamento",
    access: "bloqueada",
    professor: "Profa. Helena Souza",
  },
  {
    id: "ubiqua-a-2026-2",
    disciplina: "Computação Ubíqua",
    turma: "Turma B",
    semestre: "2026.2",
    status: "Em andamento",
    access: "bloqueada",
    professor: "Prof. Raimundo Lima",
  },
];

export const initialMaterials: Material[] = [
  {
    id: "guia-atual",
    turmaId: "ihc-a-2026-2",
    titulo: "Guia de análise heurística",
    arquivo: "guia-analise-heuristica.pdf",
    tamanho: "1,8 MB",
    paginas: 4,
    descricao: "Roteiro para inspecionar interfaces e registrar violações das heurísticas de Nielsen.",
    conteudo: [
      "Escolha o site ou aplicativo que será avaliado e descreva o contexto de uso.",
      "Registre cada violação encontrada, a heurística relacionada e a severidade do problema.",
      "Finalize com recomendações objetivas para melhorar a experiência da pessoa usuária.",
    ],
    saved: false,
  },
  {
    id: "slides-comunicabilidade",
    turmaId: "ihc-a-2026-2",
    titulo: "Comunicabilidade e sociabilidade",
    arquivo: "comunicabilidade-sociabilidade.pdf",
    tamanho: "2,4 MB",
    paginas: 18,
    descricao: "Slides da aula sobre participação, autoria e clareza nas ações do sistema.",
    conteudo: [
      "A interface comunica sua organização, as ações disponíveis e seus resultados.",
      "Autoria e contexto ajudam a compreender quem participou de uma discussão.",
    ],
    saved: false,
  },
  {
    id: "guia-anterior",
    turmaId: "ihc-b-2026-1",
    titulo: "Guia de análise heurística",
    arquivo: "guia-analise-heuristica-2026-1.pdf",
    tamanho: "1,6 MB",
    paginas: 4,
    descricao: "Versão utilizada na Turma B, no semestre 2026.1, mantida para consulta.",
    conteudo: [
      "Avaliação de interfaces: escolha o site que será avaliado.",
      "Registre as violações encontradas e associe cada uma a uma heurística.",
      "Este material pertence a uma turma encerrada e está disponível somente para leitura.",
    ],
    saved: false,
  },
  {
    id: "bibliografia-anterior",
    turmaId: "ihc-b-2026-1",
    titulo: "Bibliografia comentada",
    arquivo: "bibliografia-ihc-2026-1.pdf",
    tamanho: "860 KB",
    paginas: 7,
    descricao: "Referências comentadas da oferta de 2026.1.",
    conteudo: ["Fundamentos de IHC, usabilidade e sistemas colaborativos."],
    saved: false,
  },
];

export const initialActivities: Atividade[] = [
  {
    id: "analise-heuristica",
    turmaId: "ihc-a-2026-2",
    titulo: "Análise heurística",
    prazo: "18/12/2026 às 23h59",
    dataPrazo: "2026-12-18",
    status: "Aberta",
    tipo: "Individual",
    instrucoes:
      "Escolha uma interface, avalie-a com base nas dez heurísticas de Nielsen e envie um PDF com os registros, as evidências e as recomendações.",
  },
  {
    id: "mapa-colaborativo",
    turmaId: "ihc-a-2026-2",
    titulo: "Mapa de colaboração",
    prazo: "20/12/2026 às 23h59",
    dataPrazo: "2026-12-20",
    status: "Aberta",
    tipo: "Em grupo",
    instrucoes:
      "Em grupo, relacionem comunicação, coordenação e cooperação a uma situação acadêmica. Publiquem uma contribuição antes da entrega final.",
  },
  {
    id: "avaliacao-anterior",
    turmaId: "ihc-b-2026-1",
    titulo: "Avaliação de interfaces",
    prazo: "20/06/2026 às 23h59",
    dataPrazo: "2026-06-20",
    status: "Encerrada",
    tipo: "Individual",
    instrucoes: "Atividade encerrada. As instruções e a entrega histórica ficam disponíveis para consulta.",
  },
];

export const initialDeliveries: Entrega[] = [
  {
    id: "entrega-joao",
    atividadeId: "analise-heuristica",
    aluno: "João Pedro Santos",
    arquivo: "analise-ecommerce.pdf",
    recebidoEm: "16/12/2026 às 19h18",
    versao: 1,
  },
  {
    id: "entrega-anterior",
    atividadeId: "avaliacao-anterior",
    aluno: "Mariana Costa",
    arquivo: "avaliacao-portal.pdf",
    recebidoEm: "20/06/2026 às 21h07",
    versao: 2,
  },
];

export const initialContributions: Contribuicao[] = [
  {
    id: "contribuicao-lucas",
    atividadeId: "mapa-colaborativo",
    grupo: "Grupo Aurora",
    membros: ["Mariana Costa", "Lucas Alves", "Prof. Almeida"],
    autor: "Lucas Alves",
    titulo: "Coordenação no trabalho acadêmico",
    texto:
      "Organizamos as tarefas por responsável e prazo. O quadro compartilhado ajuda o grupo a perceber o que já foi concluído e o que ainda precisa de revisão.",
    comentarios: [
      {
        id: "comentario-inicial",
        autor: "Prof. Almeida",
        texto: "Boa síntese. Incluam também como o grupo resolve divergências durante a revisão.",
        horario: "16/12/2026 às 10h20",
      },
    ],
  },
  {
    id: "contribuicao-joao",
    atividadeId: "mapa-colaborativo",
    grupo: "Grupo Órbita",
    membros: ["João Pedro Santos", "Prof. Almeida"],
    autor: "João Pedro Santos",
    titulo: "Comunicação assíncrona no grupo",
    texto: "Registramos decisões no grupo para que todos possam acompanhar o trabalho em horários diferentes.",
    comentarios: [],
  },
];

export const initialDoubts: Duvida[] = [
  {
    id: "duvida-severidade",
    atividadeId: "analise-heuristica",
    autor: "Mariana Costa",
    texto: "Preciso atribuir uma nota de severidade para cada violação encontrada?",
    resposta:
      "Sim. Use a escala apresentada no guia e justifique brevemente a nota atribuída em cada registro.",
  },
  {
    id: "duvida-grupo",
    atividadeId: "mapa-colaborativo",
    autor: "Lucas Alves",
    texto: "Cada integrante publica uma contribuição ou o grupo publica apenas uma?",
  },
];

export const initialNotifications: Notificacao[] = [
  {
    id: "aviso-analise",
    turmaId: "ihc-a-2026-2",
    titulo: "Prazo de Análise heurística",
    texto: "A entrega pode ser enviada até 18/12/2026 às 23h59.",
    data: "Hoje, 08h30",
    destino: "atividade",
    destinoId: "analise-heuristica",
    lida: false,
  },
  {
    id: "aviso-guia",
    turmaId: "ihc-a-2026-2",
    titulo: "Novo material disponível",
    texto: "O guia de análise heurística foi publicado na turma.",
    data: "Ontem, 16h45",
    destino: "material",
    destinoId: "guia-atual",
    lida: false,
  },
  {
    id: "aviso-anterior",
    turmaId: "ihc-b-2026-1",
    titulo: "Turma encerrada",
    texto: "Os conteúdos de 2026.1 continuam disponíveis para consulta.",
    data: "22/06/2026",
    destino: "material",
    destinoId: "guia-anterior",
    lida: true,
  },
];

export const initialRequests: Solicitacao[] = [];
