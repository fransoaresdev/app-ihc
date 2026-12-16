# APP-IHC — Fechamento técnico e evidências para o artigo SBC

**Revisão em 15/12/2026 · Manuscrito v1.10**

## 1. Versão e execução

- **Repositório** [fransoaresdev/app-ihc](https://github.com/fransoaresdev/app-ihc), conforme `git remote -v`.
- **Base Git** `main`, HEAD `26a4d5b8262b2f0808b47dcd7ffbc02b47dfd00d`. [Árvore no commit analisado](https://github.com/fransoaresdev/app-ihc/tree/26a4d5b8262b2f0808b47dcd7ffbc02b47dfd00d).
- **Versão efetivamente testada** HEAD mais a árvore de trabalho local. Antes desta documentação, o Git registrou nove arquivos rastreados modificados, incluindo levantamento, visão, rastreabilidade e checklist. `mobile/`, `api/`, `docs/`, `IMPLEMENTACAO.md`, o manuscrito v1.10 e as fontes dos protótipos locais estavam sem rastreamento. O commit-base contém apenas o marcador `file` em `10-prototipo-alta-fidelidade/`. Para reproduzir os resultados em outro checkout, falta publicar um commit com as fontes efetivamente testadas.

### Como executar

Ambiente conferido em Windows, Node.js 26.13.1 e MySQL Community 8.0.46 com InnoDB. O aplicativo usa Expo SDK 54. Os projetos de [API](../api/package.json) e [mobile](../mobile/package.json) têm scripts npm próprios.

| Componente | Preparação e execução |
| --- | --- |
| MySQL e API | Provisione um banco vazio e uma conta de aplicação com permissões de migração, conforme o [guia](../IMPLEMENTACAO.md). Em `api/`, execute `npm.cmd ci`. Prepare `.env` a partir de `.env.example` e configure `DATABASE_URL` ou `host`, `DB_PORT`, `user`, `password` e `database`. Defina `STORAGE` como diretório privado gravável e ajuste `PORT` se necessário. Execute `npm.cmd run migrate`. Em banco vazio de desenvolvimento ou teste, execute `npm.cmd run seed` com `DEMO_PASSWORD` definido. Inicie com `npm.cmd start`. O servidor permite HTTP em `NODE_ENV=development`. Configure `TLS_KEY` e `TLS_CERT` para HTTPS. [Exemplo de configuração](../api/.env.example) · [Servidor](../api/server.ts) · [Conexão](../api/db.ts) |
| Cadastro e recuperação | A migração `003.sql` acrescenta as tabelas de contas. Configure `RESEND_API_KEY` e `ACCOUNT_EMAIL_FROM` para habilitar e-mails de ativação e recuperação. O provedor foi simulado nos testes desta revisão. [Contas](../api/accounts.ts) · [Migração 003](../api/migrations/003.sql) |
| Aplicativo | Em outro terminal, em `mobile/`, execute `npm.cmd ci`, prepare `.env` a partir de `.env.example` e defina `EXPO_PUBLIC_API_URL` com uma origem acessível ao aparelho. O cliente exige HTTPS fora de desenvolvimento. Execute `npm.cmd start` e abra em cliente Expo compatível com SDK 54 ou build de desenvolvimento. `npm.cmd run bundle` exporta JavaScript/Hermes. A instalação independente requer um build nativo. [Configuração Expo](../mobile/app.json) · [Cliente HTTP](../mobile/api.ts) |
| Protótipo web local | Abra [index.html](../10-prototipo-alta-fidelidade/index.html) ou execute `node 10-prototipo-alta-fidelidade/server.mjs` a partir da raiz e acesse `http://127.0.0.1:4173`. O roteiro usa dados fictícios em memória. [Roteiro e rotas](../10-prototipo-alta-fidelidade/README.md) |

### Comandos executados nesta revisão

| Comando ou inspeção | Resultado |
| --- | --- |
| `git rev-parse HEAD`, `git branch --show-current`, `git remote -v`, `git status --short`, `git ls-tree`, `git ls-files` e `git diff --stat` | Base Git e alterações preexistentes identificadas. |
| `node -v`, `mysql --version`, `Get-Command adb,emulator` | Node.js 26.13.1 e MySQL 8.0.46. Comandos Android indisponíveis no PATH. |
| `npm.cmd run typecheck` e `npm.cmd run lint` em `api/` e `mobile/` | Quatro verificações concluídas com código zero. |
| `npm.cmd test` em `mobile/` | 2/2 passaram. Índice local e aviso de cópia ausente, além de contraste da paleta. O Node emitiu aviso de autodetecção de módulo. [Suíte mobile](../mobile/checks.test.mjs) |
| `npm.cmd run migrate` duas vezes, `npm.cmd run seed`, `SHOW TABLES`, consulta a `INFORMATION_SCHEMA.KEY_COLUMN_USAGE` e `npm.cmd test` em `api/` | MySQL temporário em loopback, `NODE_ENV=test`, banco `ihc_test` e armazenamento separado. Migrações 001–003 registradas, reaplicação sem duplicação e 15 tabelas incluindo `migrations`. Passaram seis subtestes e o agregador (7/7). As falhas de e-mail simulado e `EEXIST` foram injetadas pelos testes. [Suíte da API](../api/integration.test.ts) |
| `node --test 10-prototipo-alta-fidelidade/tests/prototipo.test.mjs` | 11/11 passaram, incluindo renderização das 19 telas cobertas e servidor estático. [Testes do protótipo](../10-prototipo-alta-fidelidade/tests/prototipo.test.mjs) |
| `npm.cmd run bundle -- --output-dir <diretório-temporário>` em `mobile/` | Exportação Hermes concluída para Android e iOS com origem HTTPS ilustrativa. Os bundles foram gravados fora do repositório. |
| Python com `zipfile` e `ElementTree`, comparação SHA-256 e inspeção visual dos PNG | Seções, tabelas, mídias e links do DOCX identificados. Os cinco PNG em `.local/word/media/` coincidem com os embutidos no manuscrito. |
| Consulta web e `curl.exe -L --max-time 12` para Figma e GitHub | Páginas inacessíveis pela ferramenta de consulta. A conexão direta retornou HTTP 000, sem resposta HTTP do servidor neste ambiente. |

## 2. Arquitetura e dados

### Componentes implementados

```mermaid
flowchart LR
    M["React Native / Expo<br/>Aluno, professor e administrador"]
    A["Node.js / Express<br/>Sessões, autorização e serviços"]
    D[("MySQL / InnoDB<br/>Vínculos e metadados")]
    F[("Diretório privado STORAGE<br/>Materiais e versões em binário")]
    L[("Dispositivo: SecureStore e arquivos<br/>Sessão e cópias locais")]
    E["Resend<br/>Ativação e recuperação"]
    M -->|"REST, Bearer e binários<br/>HTTPS fora de desenvolvimento"| A
    A -->|"mysql2 e transações"| D
    A -->|"gravação e download autorizado"| F
    M -->|"salva e consulta"| L
    A -->|"quando configurado"| E
```

A API autoriza por sessão, papel e turma e responde após a transação. O cliente guarda a sessão em SecureStore e separa as cópias locais por conta. O banco guarda registros e chaves dos arquivos, e a API lê os binários em disco privado. [Cliente](../mobile/App.tsx) · [Cópias locais](../mobile/Saved.tsx) · [Roteamento](../api/app.ts) · [Acesso](../api/access.ts) · [Transações](../api/db.ts) · [Arquivos](../api/files.ts) · [Contas](../api/accounts.ts)

### Entidades e relações confirmadas no MySQL

O diagrama cobre as 14 tabelas de domínio. A tabela `migrations` controla as versões de esquema. [Migração 001](../api/migrations/001.sql) · [Migração 002](../api/migrations/002.sql) · [Migração 003](../api/migrations/003.sql)

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : possui
    USERS ||--o{ CLASSES : leciona
    USERS ||--o{ MEMBERS : integra
    CLASSES ||--o{ MEMBERS : vincula
    USERS ||--o{ REQUESTS : solicita
    USERS |o--o{ REQUESTS : decide
    CLASSES ||--o{ REQUESTS : recebe
    CLASSES ||--o{ MATERIALS : oferece
    CLASSES ||--o{ ACTIVITIES : oferece
    ACTIVITIES |o--o| ACTIVITIES : substituicao
    ACTIVITIES ||--o{ SUBMISSIONS : recebe
    USERS ||--o{ SUBMISSIONS : envia
    SUBMISSIONS ||--o{ VERSIONS : conserva
    VERSIONS |o--o| SUBMISSIONS : versao_valida
    CLASSES ||--o{ TEAMS : organiza
    USERS ||--o{ TEAMS : participa
    ACTIVITIES ||--o{ MESSAGES : contextualiza
    USERS ||--o{ MESSAGES : assina
    MESSAGES |o--o{ MESSAGES : recebe_respostas
    CLASSES ||--o{ NOTICES : publica
    ACTIVITIES |o--o{ NOTICES : referencia
    MATERIALS |o--o{ NOTICES : referencia
    USERS |o--o| REGISTRATIONS : conta_criada
    USERS |o--o{ REGISTRATIONS : analisa
    USERS ||--o| PASSWORD_CODES : recebe
    CLASSES {
        int id PK
        string subject
        string section
        string semester
    }
    SUBMISSIONS {
        int id PK
        int activity FK
        int student FK
        string valid FK
    }
    VERSIONS {
        string storageKey PK
        int submission FK
        string requestId
        datetime received
    }
```

`submissions` é única por `(activity, student)`. A FK composta `submissions(id, valid) → versions(submission, storageKey)` restringe o ponteiro à própria entrega. `activities.original` é opcional, único e autorreferente. `teams` tem chave `(classId, team, userId)`. A API valida o nome textual de grupo de `messages.team` em conjunto com turma, atividade e usuário. [Esquema](../api/migrations/001.sql) · [FK composta](../api/migrations/002.sql) · [Mensagens](../api/interactions.ts)

### Envio, reenvio e conferência

```mermaid
sequenceDiagram
    actor Aluno
    participant API as API Express
    participant DB as MySQL
    participant Disco as STORAGE
    actor Docente
    Aluno->>API: Primeiro envio com arquivo e chave de idempotência
    API->>DB: Verifica vínculo, turma, atividade, prazo e cancelamento
    API->>Disco: Grava binário com chave própria
    API->>DB: Registra versão e atualiza ponteiro
    API-->>Aluno: Recibo após commit
    Aluno->>API: Reenvio com novo arquivo e nova chave
    alt Reenvio confirmado dentro do prazo
        API->>Disco: Grava novo binário
        API->>DB: Registra versão e move ponteiro na mesma transação
        API-->>Aluno: Novo recibo após commit
    else Falha de gravação ou regra violada
        API-->>Aluno: Erro e versão anterior preservada
    end
    Docente->>API: Consulta histórico da turma
    API->>DB: Computa currentVersion pela comparação com o ponteiro
    API-->>Docente: Histórico autorizado para conferência da atividade
```

- **Prazo e repetição.** A API verifica em UTC se a atividade está aberta antes e depois de gravar o binário e confere o horário persistido de recebimento. Uma repetição idêntica com a mesma chave devolve o recibo anterior sem mover o ponteiro. A mesma chave com nome ou conteúdo diferente é recusada. [Envio](../api/submissions.ts) · [Testes](../api/integration.test.ts)
- **Cancelamento e substituição.** O docente da turma publica outra atividade com prazo futuro e referência à original. A API cancela a original e cria a substituta com ID próprio na mesma transação. O histórico original permanece acessível. O aluno pode enviar na substituta mesmo se já entregou na original, de forma facultativa. [Regra](../api/academic.ts) · [Formulário e estados](../mobile/Workspace.tsx)
- **Conferência e falha.** O docente filtra a atividade selecionada por `currentVersion`. Uma falha após a gravação em disco pode deixar arquivo privado sem referência, enquanto a transação preserva o ponteiro anterior. [Histórico](../api/submissions.ts) · [Conferência](../mobile/Workspace.tsx) · [Limite de banco e disco](../IMPLEMENTACAO.md)

### Diferenças entre a proposta e a implementação

| Planejamento | Estado observado |
| --- | --- |
| Modelo conceitual separa Disciplina e Turma. DEC15 inclui curso ou programa. | O esquema guarda `subject`, `section` e `semester` em `classes`. Entidade Disciplina e agrupamento por curso ou programa permanecem previstos. [Artigo, §6.2 e Figura 2](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx) · [DEC15](../02-definicao-sistema/decisoes/registro-decisoes.md) · [Esquema](../api/migrations/001.sql) |
| DEC09 da Etapa 02 admite professor responsável ou administrador no ingresso. | A RN01 da Tabela 3 do artigo e o código atual atribuem a decisão à administração. Preserve a redação e os IDs em cada fonte. [DEC09](../02-definicao-sistema/decisoes/registro-decisoes.md) · [Artigo](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx) · [Permissões](../api/access.ts) |
| Figura 1 prevê HTTPS, arquivos privados e leitura offline. | A topologia está implementada. HTTP é admitido em desenvolvimento. A leitura inline abrange TXT, MD e CSV. Outros formatos usam compartilhamento do sistema. TLS de entrega e leitura offline em aparelho seguem sem verificação. [Servidor](../api/server.ts) · [Arquivos](../api/files.ts) · [Leitura](../mobile/Saved.tsx) |
| Figura 4 mostra recibo e detalhe docente em telas ilustrativas. Artigo ainda apresenta implementação mobile como continuidade. | O recibo fica no detalhe da atividade e a conferência na seção docente. O código local inclui mobile, API e MySQL, além de cadastro e recuperação fora do recorte original das figuras. SIGUEMA permanece fora do escopo conforme DEC13. [Artigo, §§7.4 e 10](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx) · [Serviços nativos](../mobile/Workspace.tsx) · [Migração 003](../api/migrations/003.sql) · [Decisões](../02-definicao-sistema/decisoes/registro-decisoes.md) |

## 3. Rastreabilidade

RF e RNF seguem a Tabela 4 do artigo. RN01, RN05, RN06 e RN08 referem-se à Tabela 3 do mesmo artigo, com definições próprias em relação às [regras preliminares da Etapa 02](../02-definicao-sistema/regras-negocio/regras-preliminares.md). Os códigos NU seguem o [levantamento de necessidades](../01-levantamento-necessidades/DOC-01-levantamento-necessidades.md). **Implementado** indica suporte demonstrado pelo código e pela verificação indicada. **Parcial** aponta lacuna na cobertura. **Previsto** identifica planejamento. **Não verificado** indica ausência de confirmação nesta revisão.

| Necessidade ou requisito | Regra ou decisão | Tela ou rota | Status e evidência |
| --- | --- | --- | --- |
| RF13 · Login | DEC07 | Login → área do perfil. `POST /login` | **Implementado.** Sessão em SecureStore e entrada por perfil. Testes HTTP cobrem credenciais válidas e inválidas. [Tela](../mobile/App.tsx) · [API](../api/access.ts) · [Teste](../api/integration.test.ts) |
| NU03 · RF14 · Seleção e troca de turma | RNF02 | Turmas → Serviços → Trocar turma. `GET /classes` e `/classes/:id/:resource` | **Implementado.** Disciplina, turma e semestre contextualizam os serviços. A troca e a navegação do protótipo passaram em teste. [App](../mobile/App.tsx) · [Serviços](../mobile/Workspace.tsx) · [Teste do protótipo](../10-prototipo-alta-fidelidade/tests/prototipo.test.mjs) |
| NU03, NU12 · RF15 · Turmas anteriores | DEC16 | Turmas anteriores → Serviços → Materiais | **Parcial.** Busca e lista de encerradas, contexto no app e bloqueio de escrita. A retenção do contexto ao abrir PDF depende do leitor externo e ficou pendente. [App](../mobile/App.tsx) · [Bloqueio](../api/access.ts) · [Leitura](../mobile/Saved.tsx) |
| RF16 · Solicitação e decisão de acesso | RN01 do artigo · DEC08 | Descobrir turmas e Pedidos. `POST /classes/:id/request`, `GET /requests`, `POST /requests/:id` | **Implementado.** Pendente e recusado mantêm serviços indisponíveis. Aprovação administrativa cria vínculo somente na turma solicitada e na mesma transação. Teste cobre recusa, aprovação e rejeição de decisão docente. [Tela](../mobile/App.tsx) · [Regra](../api/access.ts) · [Teste](../api/integration.test.ts) |
| NU06 · RF02 e RF07 · Prazo de entrega | RN05 do artigo | Atividades, detalhe e Calendário. `GET /classes/:id/activities` e `POST /classes/:id/submit` | **Implementado.** Prazo e status na interface. A API rejeita nova versão fora do prazo. [Tela](../mobile/Workspace.tsx) · [Regra](../api/submissions.ts) · [Teste](../api/integration.test.ts) |
| RF17 · Cancelamento e substituição | RN05 do artigo · RF12 | Atividade → Substituir atividade. `POST /classes/:id/activities` com `original` | **Implementado.** Bloqueia envio na original, mantém as entregas e aceita envio facultativo na substituta. [Tela](../mobile/Workspace.tsx) · [API](../api/academic.ts) · [Teste](../api/integration.test.ts) |
| NU04, NU14 · RF03 · Envio e confirmação de recebimento | RN05 e RN06 do artigo | Detalhe da atividade e conferência. `POST /classes/:id/submit?activity=…` | **Implementado.** Anexo pendente e recibo com arquivo, atividade, oferta e horário. A visão docente consulta a entrega correspondente. [Tela](../mobile/Workspace.tsx) · [Recibo](../api/submissions.ts) · [Teste](../api/integration.test.ts) |
| RF18 · Reenvio · RF09 histórico | RN06 do artigo | Enviar ou reenviar, Histórico e Conferir entregas válidas. `GET /classes/:id/history` | **Implementado.** Falha preserva a versão válida e repetição idêntica preserva o recibo. Histórico expõe versões. [Tela](../mobile/Workspace.tsx) · [Regra](../api/submissions.ts) · [Teste](../api/integration.test.ts) |
| NU05, NU08 · RF04 e RF06 · Discussão e visibilidade de grupo | RN08 do artigo | Interações → atividade → grupo. `GET/POST /classes/:id/messages?activity=…&team=…` | **Implementado.** Autoria e resposta vinculada. Consulta e publicação de grupo exigem cadastro, inclusive de professor. A API rejeita referência de resposta a outro grupo ou atividade. [Tela](../mobile/Workspace.tsx) · [Regra](../api/interactions.ts) · [Teste](../api/integration.test.ts) |
| NU09 · RNF02 e RNF03 · Cabeçalho `#2B3C50` | [Guia visual](design-system.md#cabeçalho-das-telas-internas) | Telas internas dos três perfis, cadastro, recuperação e serviços | **Implementado no código.** Token exato, área segura superior, alvo de toque de 48 unidades e contraste aprovado no teste. Aparência nativa pendente. [Tema](../mobile/theme.ts) · [Componente](../mobile/InternalScreen.tsx) · [Teste](../mobile/checks.test.mjs) |
| NU03, NU12 · RF08, RF15, RNF02 · Busca expansível | [Guia visual](design-system.md#cabeçalho-das-telas-internas) | Turmas e Materiais | **Implementado no código.** Lupa abre o campo com foco. Fechar limpa a consulta. Turmas filtra localmente e Materiais consulta a API. Validação nativa de foco e teclado pendente. [Componente](../mobile/InternalScreen.tsx) · [Turmas](../mobile/App.tsx) · [Materiais](../mobile/Workspace.tsx) |
| NU03, NU09 · RNF02 · Seta de retorno | [Guia visual](design-system.md#cabeçalho-das-telas-internas) | Telas com destino anterior | **Implementado no código.** Ação disponível nos percursos com retorno e omitida na raiz. Usa os mesmos destinos do botão físico Android. Trocar turma tem ação própria. [Componente](../mobile/InternalScreen.tsx) · [Histórico](../mobile/App.tsx) · [Serviços](../mobile/Workspace.tsx) |

## 4. Evidências para o artigo

### Figuras disponíveis e lacunas

A Figura 4 do [DOCX v1.10](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx) é uma composição de wireframes com dados fictícios. A mídia abre como `word/media/image2.png` no pacote DOCX. A [cópia local](../.local/word/media/image2.png) coincide por SHA-256 e está fora dos arquivos rastreados. As mídias `image3.png`, `image4.png` e `image5.png` correspondem à arquitetura, ao modelo lógico e à sequência do manuscrito. `image1.png` é um diagrama de navegação e contexto, com os destinos dos serviços.

| Figura candidata | Arquivo e disponibilidade | Legenda proposta |
| --- | --- | --- |
| Login | Captura **não verificada**. Origem nativa [App.tsx](../mobile/App.tsx), com alternativa de captura simulada em [`renderLoginView`](../10-prototipo-alta-fidelidade/src/views-common.mjs). | Tela de entrada do APP-IHC com autenticação por e-mail e senha e acesso à recuperação de conta e ao cadastro. |
| Seleção de turma | Captura **não verificada**. O painel esquerdo de `word/media/image2.png` mostra a leitura de uma oferta anterior. A seleção pode ser capturada em [`Courses`](../mobile/App.tsx) ou [`renderTurmasView`](../10-prototipo-alta-fidelidade/src/views-common.mjs). | Seleção de ofertas atuais e anteriores por disciplina e semestre. Na versão nativa, a lupa abre o campo de busca. |
| Central de serviços | Captura **não verificada**. O diagrama `word/media/image1.png` representa a navegação. Origem [Workspace.tsx](../mobile/Workspace.tsx) ou [`renderClassServicesView`](../10-prototipo-alta-fidelidade/src/views-common.mjs). | Central de serviços da turma selecionada, com disciplina, turma e semestre visíveis. |
| Confirmação de entrega e conferência | **Wireframe disponível** nos painéis central e direito de `word/media/image2.png` da [Figura 4](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx). Captura nativa **não verificada**. Implementação em [`Details` e `Review`](../mobile/Workspace.tsx). | Confirmação simulada de recebimento ao aluno e conferência pelo docente, com arquivo, horário e contexto da turma. Fonte: wireframes do APP-IHC. |
| Colaboração | Captura **não verificada**. Origem nativa [`Discussion`](../mobile/Workspace.tsx) ou origem web [views-collab-admin.mjs](../10-prototipo-alta-fidelidade/src/views-collab-admin.mjs). | Discussão de uma atividade de grupo com contribuição identificada por autoria e comentário vinculado à mensagem de origem. |

Para cada captura futura, registre origem, plataforma, revisão e uso de dados simulados. Numere as figuras, cite-as no corpo do artigo e revise as legendas no modelo adotado pelo evento. [Modelo para autores de conferências da SBC, cópia disponibilizada pela ERAD-SE](https://crad-se.github.io/erad-se2026/assets/files/sbc_template.pdf)

### Comunicabilidade, sociabilidade e acessibilidade

| Exemplo concreto | Relação com IHC e limite da evidência |
| --- | --- |
| A ficha da turma informa disciplina, turma e semestre. A área de entrega distingue anexo pendente de entrega recebida e mostra horário. | **Comunicabilidade.** Esses elementos indicam onde o aluno está, o que ainda falta e quando o sistema confirma a operação. Exemplificam visibilidade do estado e consistência em Nielsen. Podem ser investigados nas tarefas A1, A2 e P1. [Turma](../mobile/App.tsx) · [Entrega](../mobile/Workspace.tsx) · [Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| A discussão indica autor e horário, agrupa respostas sob a contribuição de origem e delimita a conversa por grupo cadastrado. | **Sociabilidade.** Autoria e contexto de participação são visíveis. A RN08 determina quem tem acesso ao conteúdo. A API foi testada quanto a esse limite. Resta observar se usuários compreendem quem verá a contribuição. [Discussão](../mobile/Workspace.tsx) · [Regra](../api/interactions.ts) · [Teste](../api/integration.test.ts) |
| A seta tem rótulo acessível, a lupa anuncia o estado expandido e os estados de turma e entrega têm texto. Cabeçalho e título usam par de cores contrastante. | **Acessibilidade.** O teste verificou contraste mínimo de 4,5:1 nos pares selecionados. Área de toque, leitura assistiva, foco e efeito do teclado pedem inspeção em aparelho. As correspondências com Nielsen orientam a avaliação, cuja aplicação formal permanece prevista. [Cabeçalho](../mobile/InternalScreen.tsx) · [Componentes](../mobile/ui.tsx) · [Teste](../mobile/checks.test.mjs) |

Na avaliação orientada pela ISO 9241-11:2018, registre perfil, tarefa, versão, dispositivo e conectividade para caracterizar o contexto de uso. Observe conclusão correta para eficácia, tempo e intervenções para eficiência, e facilidade percebida como indicador de satisfação da tarefa. A SIM-01 ensaiou esse registro com dados fictícios. A facilidade por tarefa é uma medida própria, distinta de SUS. [Artigo, §§8.1–8.5](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx) · [ISO 9241-11:2018, escopo público](https://www.iso.org/standard/63500.html)

### Links de entrega

- **Figma** [APP-IHC no Figma Community](https://www.figma.com/community/file/1714282837821215981). Acesso **não verificado** nesta revisão. A consulta direta não recebeu resposta HTTP e o [registro anterior](../IMPLEMENTACAO.md) documenta HTTP 403. Falta confirmar a abertura do modo de apresentação para avaliadores sem acesso prévio.
- **Código** [GitHub, commit-base 26a4d5b](https://github.com/fransoaresdev/app-ihc/commit/26a4d5b8262b2f0808b47dcd7ffbc02b47dfd00d). Hash verificado localmente, acesso remoto **não verificado**. O link reproduzível da versão testada depende da publicação das fontes locais.
- **Protótipo complementar** [Protótipo web local e roteiro](../10-prototipo-alta-fidelidade/README.md). Testes cobrem renderização e navegação simulada. A entrega de alta fidelidade em Figma permanece a definida em [DEC14](../02-definicao-sistema/decisoes/registro-decisoes.md).

## 5. Avaliação e fechamento

### Cenários técnicos e de interface

| Cenários | Plataforma e método | Resultado e estado | Evidência |
| --- | --- | --- | --- |
| Login, decisão administrativa, vínculo, recusa e turma encerrada | Windows, Node.js, Express em loopback e MySQL isolado. HTTP com perfis e dados fictícios. | **Implementado.** Aprovação libera o vínculo da oferta. Recusa e turma encerrada bloqueiam operações conforme a regra. | [Integração](../api/integration.test.ts) |
| Envio, reenvio concorrente e repetido, falha de armazenamento e conferência | Mesmo ambiente, upload binário e falha injetada. | **Implementado.** Recibo consistente, repetição idêntica e preservação da versão válida após falha. | [Integração](../api/integration.test.ts) |
| Prazo, cancelamento e substituição | Mesmo ambiente, tentativas de envio na atividade vencida, na original cancelada e na substituta. | **Implementado.** Envio fora do prazo e na original cancelada bloqueado. Substituta aceita envio conforme a regra. | [Integração](../api/integration.test.ts) |
| Colaboração, busca de materiais, avisos e arquivos privados | Mesmo ambiente. HTTP com perfis e grupos distintos, pesquisa e downloads. | **Implementado.** Autorização por turma, atividade e grupo exercitada. Conteúdo e avisos retornaram no contexto esperado. | [Integração](../api/integration.test.ts) |
| Cadastro, aprovação, senha inicial e redefinição | Mesmo ambiente, com provedor de e-mail simulado. | **Parcial.** Aprovação, falha de envio e invalidação de código e sessão exercitadas. Entrega real de e-mail pendente. | [Integração](../api/integration.test.ts) |
| Envio e conferência, reenvio com falha, turma anterior, ingresso, colaboração e leitura offline | Protótipo web estático. Node.js, ações simuladas, renderização de telas e servidor HTTP local. | **Implementado no protótipo local.** Os seis cenários do roteiro passaram na suíte. Upload e offline do protótipo são simulações em memória. | [Roteiro](../10-prototipo-alta-fidelidade/README.md) · [Teste](../10-prototipo-alta-fidelidade/tests/prototipo.test.mjs) |
| Cópia ausente, leitura local e contraste visual | Node.js, sistema de arquivos temporário e cálculo de contraste. | **Parcial.** Lógica e pares de cores testados passaram. Modo avião, leitores externos e acessibilidade nativa pendentes. | [Testes mobile](../mobile/checks.test.mjs) |
| Exportação Android e iOS | Windows, Expo/Metro, diretório temporário. | **Implementado.** Bundles Hermes gerados para as duas plataformas. Instalação e execução nativas são evidências distintas. | [Script mobile](../mobile/package.json) · [Execução desta revisão](#comandos-executados-nesta-revisão) |
| Cabeçalho, foco da busca, seta de retorno e contexto acadêmico em aparelho | Android e iOS, com aparelho ou emulador e execução do aplicativo. | **Não verificado.** Falta observar área segura, fontes ampliadas, toque, teclado, TalkBack, VoiceOver e botão físico Android. | [Código](../mobile/InternalScreen.tsx) · [Guia visual](design-system.md) |
| Avaliação empírica de usabilidade, comunicabilidade e sociabilidade | Sessões com participantes reais em contexto definido. | **Previsto.** A aprovação preliminar do QV01 refere-se ao instrumento para validar necessidades. Coleta empírica e resultados verificáveis seguem pendentes. | [Registro da Etapa 01](../01-levantamento-necessidades/validacoes/registro-validacao.md) · [Pendências da Etapa 02](../02-definicao-sistema/validacoes/pendencias.md) |

### SIM-01 — avaliação exploratória simulada

O manuscrito descreve roteiro moderado orientado por DECIDE, três alunos e dois professores fictícios e uso **representado** do Figma Present em celulares Android e iPhone. Estado **implementado como simulação documentada**. A evidência dos números são as seções 8.1–8.5 e a Tabela 6 do manuscrito. As fichas e o protocolo completo da referência interna “Avaliações consolidadas” não foram localizados no repositório. [Manuscrito v1.10](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx)

| Tarefa simulada | Tentativas | Sem ajuda | Com ajuda | Incompletas | Mediana de tempo das conclusões | Mediana de facilidade (1–5) |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| A1 · Enviar PDF na turma atual | 3 | 2 | 1 | 0 | 82 s (n=3) | 3 |
| A2 · Localizar guia de 2026.1 | 3 | 1 | 1 | 1 | 74,5 s (n=2) | 2 |
| A3 · Comentar contribuição de colega | 3 | 3 | 0 | 0 | 47 s (n=3) | 4 |
| P1 · Docente localizar entrega da aluna | 2 | 1 | 1 | 0 | 69 s (n=2) | 4 |
| **Total** | **11** | **7** | **3** | **1** | — | — |

A2 motivou destacar **Turmas anteriores** e manter o semestre visível. As outras revisões explicitaram o estado pendente após anexar o arquivo, destacaram a conferência docente e esclareceram a ação **Comentar contribuição**. Os números descrevem situações fictícias e sustentam hipóteses a investigar em sessões reais.

### Pendências por entregável

| Entregável | Estado | Falta para o fechamento |
| --- | --- | --- |
| Artigo SBC | **Parcial** | Inserir e revisar os blocos abaixo. Atualizar resumo, tecnologias e conclusão para refletir a implementação local. Revisar as Figuras 1–3 conforme os recortes implementados, identificar a Figura 4 como wireframe e completar as capturas faltantes. Conferir referências, legendas e PDF final conforme o modelo e o limite de páginas do evento. |
| Protótipo navegável | **Parcial** | Validar abertura do Figma em modo de apresentação e permissão para avaliadores. Conferir ligações prioritárias por perfil e exportar figuras da versão entregue. O protótipo web local tem roteiro reproduzível próprio. |
| Código-fonte | **Parcial** | Registrar a versão testada em commit publicável com fontes, lockfiles, migrações e exemplos de configuração. Conferir acesso e reproduzir a execução em checkout limpo. Credenciais, armazenamento privado e arquivos temporários ficam fora da entrega. |
| Resultados técnicos | **Implementado** para suítes e exportação. **Não verificado** em uso nativo. | Associar os resultados ao commit publicado. Rodar os percursos em Android e iOS, incluindo cabeçalho e área segura, retorno, teclado, leitor de tela, compartilhamento de arquivos, modo avião e conexão HTTPS do ambiente de entrega. |
| Resultados de avaliação de IHC | **Parcial** para o registro da SIM-01. **Previsto** com participantes reais. | Anexar ou referenciar protocolo DECIDE e fichas da Tabela 6. Para avaliação empírica, documentar condições, autorização aplicável, amostra e resultados observados. Preservar a distinção entre SIM-01, validação de necessidades via QV01 e testes automatizados. |

## Blocos prontos para revisão e inserção no artigo

### Arquitetura

**Inserção sugerida.** Seção 6.1, junto à Figura 1. Use o trecho sobre o modelo relacional para atualizar a seção 6.2 e a Figura 2.

> A arquitetura implementada do APP-IHC organiza o cliente móvel em React Native, TypeScript e Expo e os serviços em uma API REST com Node.js e Express. A API concentra autenticação, autorização por perfil e turma e as regras de escrita. O MySQL com InnoDB registra os vínculos acadêmicos e os metadados das entregas. Cada oferta mantém disciplina, turma e semestre, e o acesso do aluno depende do vínculo com a oferta correspondente. Os arquivos binários permanecem no armazenamento privado do servidor. O dispositivo mantém a sessão e as cópias de materiais salvas para consulta local.

Fontes técnicas: [cliente e sessão](../mobile/App.tsx), [roteamento](../api/app.ts), [autorização](../api/access.ts), [esquema](../api/migrations/001.sql), [transações](../api/db.ts), [arquivos privados](../api/files.ts) e [cópias locais](../mobile/Saved.tsx).

### Implementação

**Inserção sugerida.** Nova subseção após 7.4 para a implementação React Native. Vincule o fluxo de entrega à seção 6.2 e à Figura 3.

> O aplicativo oferece percursos para aluno, professor e administrador e mantém disciplina, turma e semestre visíveis nos serviços. O cabeçalho interno padroniza os controles de retorno e de busca nos contextos em que se aplicam. Na entrega de trabalho, a API verifica vínculo, prazo e estado da atividade antes de registrar uma versão. O recibo é exibido após a confirmação da transação. Um reenvio confirmado atualiza o ponteiro da versão válida e preserva o histórico. Quando o reenvio falha, a versão anterior continua válida. A atividade substituta recebe outro identificador e prazo próprio, preservando as entregas da original. Nas discussões em grupo, a consulta e a publicação dependem do vínculo do usuário ao grupo na turma.

Fontes técnicas: [navegação e contexto](../mobile/App.tsx), [cabeçalho e busca](../mobile/InternalScreen.tsx), [telas acadêmicas e recibo](../mobile/Workspace.tsx), [substituição](../api/academic.ts), [prazo e versões](../api/submissions.ts), [restrição relacional](../api/migrations/002.sql) e [interações](../api/interactions.ts).

### Avaliação

**Inserção sugerida.** Seções 8.2 e 8.4 para método e resultados. Use a última frase também nas seções 9 e 10 para atualizar limites e trabalhos futuros.

> A SIM-01 foi uma avaliação exploratória simulada com cinco perfis fictícios, quatro tarefas e 11 tentativas. Sete tentativas terminaram sem ajuda, três com ajuda e uma ficou incompleta. O exercício orientou ajustes na localização de ofertas anteriores, no estado pendente da entrega, na conferência docente e na ação de comentar contribuições. Em uma verificação técnica posterior, testes automatizados com MySQL isolado exercitaram autorização, versionamento e colaboração, e a exportação Expo gerou bundles para Android e iOS. Esses resultados documentam os comportamentos verificados em software. A execução em dispositivos e a avaliação com participantes permanecem etapas futuras para examinar eficácia, eficiência e satisfação no contexto de uso.

Fontes técnicas e de avaliação: [manuscrito, Tabela 6 e §§8.1–8.5](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx), [testes da API](../api/integration.test.ts), [testes mobile](../mobile/checks.test.mjs), [scripts de exportação](../mobile/package.json), [registro desta execução](#comandos-executados-nesta-revisão) e [ISO 9241-11:2018](https://www.iso.org/standard/63500.html).

### Motion Design na interface mobile

A versão 1.3 do Design System associa **NU02** ao uso em telas móveis com limites de deslocamento, **NU03** à navegação previsível entre destinos e estabilidade do contexto, **NU09** à redução de movimento, leitura assistiva e estados textuais, e **NU10** ao feedback imediato e à ausência de atrasos artificiais. A estabilidade da identidade e do rodapé favorece o reconhecimento e a orientação espacial como hipóteses de design. O feedback de busca, carregamento, confirmação e erro concretiza visibilidade do estado. O retorno existente e a confirmação antes de substituir uma atividade apoiam controle, liberdade e prevenção de erros. A consistência das curvas e o movimento restrito ao conteúdo que muda seguem o princípio de design estético e minimalista. [Guia visual 1.3](design-system.md#7-motion-design--transições-e-microinterações) · [Heurísticas de Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/)

Pela ISO 9241-11, examine eficácia pela conclusão correta da tarefa, eficiência pelo tempo e esforço e satisfação pelo relato, no contexto de aparelho, conectividade e preferência de movimento. Oriente o teste por percursos de retorno, troca de turma, busca e confirmação de entrega. Observe perda de contexto, erros e percepção de continuidade. Redução da carga cognitiva, ganho de fluidez no uso e 60 FPS são hipóteses ou metas a verificar com participantes e em aparelhos, separadamente das verificações de código. [ISO 9241-11:2018](https://www.iso.org/standard/63500.html) · [Transições](../mobile/motion.tsx) · [Componentes](../mobile/ui.tsx) · [Navegação](../mobile/App.tsx)
