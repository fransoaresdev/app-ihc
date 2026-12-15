# APP-IHC · Protótipo Navegável de Alta Fidelidade (UEMA)

Protótipo mobile navegável em português do Brasil para alunos, professores e administradores acadêmicos da pós-graduação da UEMA, com fundo claro, identidade em verde-petróleo (`#14534E`), contraste WCAG AA mínimo de `4,5:1` verificado em teste automatizado e layout adaptável a telas estreitas sem rolagem horizontal.

## Como abrir e executar

O protótipo não exige instalação de pacotes nem conexão externa:

1. **Abertura direta no navegador:** abra [`index.html`](./index.html) diretamente no navegador (duplo clique ou `file://`).
2. **Servidor HTTP local (opcional):**
   ```powershell
   node 10-prototipo-alta-fidelidade/server.mjs
   ```
   Acesse `http://127.0.0.1:4173`.
3. **Validação automatizada dos cenários e contraste:**
   ```powershell
   node --test 10-prototipo-alta-fidelidade/tests/prototipo.test.mjs
   ```
4. **Recompilar `app.bundle.js` (após editar `src/`):**
   ```powershell
   node 10-prototipo-alta-fidelidade/build.mjs
   ```

## Contas de demonstração

Disponíveis com um toque na tela de entrada (`#/entrar`), na barra auxiliar superior da simulação e por digitação manual no formulário de login:

| Perfil | Nome | E-mail | Senha |
|---|---|---|---|
| **Aluna** | Mariana Costa | `mariana.costa@aluno.uema.br` | `aluno123` |
| **Professor** | Prof. Ricardo Almeida | `ricardo.almeida@uema.br` | `prof123` |
| **Administradora acadêmica** | Ana Paula Ribeiro | `secretaria.pecs@uema.br` | `admin123` |

## Rotas conectadas

- `#/entrar` — Tela de entrada com 3 contas de demonstração + login por e-mail/senha + erro para credenciais inválidas.
- `#/turmas?aba=atuais|anteriores&q=...` — **Minhas turmas** (abas *Turmas atuais* e *Turmas anteriores*, busca por disciplina ou semestre, cartões `Disciplina · Turma · Semestre · Estado` e pedidos de ingresso).
- `#/solicitacoes` — **Solicitações de acesso** da aluna (`Pendente`, `Aprovada`, `Recusada`).
- `#/notificacoes?turma=...` — **Notificações** filtráveis por disciplina, abrindo o material ou atividade correspondente.
- `#/conta` — **Minha conta**, troca rápida de perfil mantendo o estado da sessão e restauração dos dados iniciais.
- `#/turmas/:turmaId` — **Serviços da turma** (*Materiais*, *Atividades*, *Interações*, *Calendário*, *Histórico de trabalhos* e *Notificações*), cabeçalho contextual com **Trocar turma** e modo de consulta em turmas encerradas.
- `#/turmas/:turmaId/materiais?q=...` e `#/turmas/:turmaId/materiais/:materialId?q=...` — Lista com busca restrita à turma, estado *Carregando*, ação *Salvar para acesso offline*, leitura de cópia salva sem conexão, aviso *Material não disponível offline* e retorno preservado à busca.
- `#/turmas/:turmaId/atividades` e `#/turmas/:turmaId/atividades/:atividadeId?from=...&data=...` — Lista com prazo e estado, seleção de PDF, revisão com `Arquivo anexado` e `Pendente: falta confirmar o envio`, recibo `Entrega recebida` (arquivo, turma e horário), reenvio antes do prazo, simulação de falha preservando a versão anterior, cancelamento docente e publicação de substituta.
- `#/turmas/:turmaId/atividades/:atividadeId/entregas?aluno=...` — **Entregas recebidas** (visão docente com destaque para a versão válida e horário do recebimento).
- `#/turmas/:turmaId/historico` — **Histórico de trabalhos** da aluna (atividade, turma, situação, arquivo/versão válida e horário).
- `#/turmas/:turmaId/interacoes?aba=duvidas|contribuicoes&atividade=...` e `#/turmas/:turmaId/interacoes/:contribuicaoId` — Dúvidas e respostas vinculadas às atividades + contribuições e comentários restritos aos membros e professor cadastrados no grupo.
- `#/turmas/:turmaId/calendario?data=YYYY-MM-DD` — Seleção de data com prazo, abertura da atividade e retorno preservado ao dia selecionado.
- `#/turmas/:turmaId/notificacoes` — Avisos no contexto da turma selecionada.
- `#/turmas/:turmaId/publicar-material` e `#/turmas/:turmaId/publicar-atividade?origem=...` — Publicação docente de materiais, atividades novas e atividades substitutas.
- `#/admin/solicitacoes?status=...` e `#/admin/solicitacoes/:solicitacaoId` — Lista e análise administrativa com ações **Aprovar** e **Recusar** refletidas no percurso da aluna.

## Roteiro dos 6 cenários validados

1. **Envio inicial e conferência docente:** Entre como *Mariana Costa* → abra `Interação Humano-Computador · Turma A · 2026.2 · Em andamento` → *Atividades* → *Análise heurística* → anexe um PDF (veja `Arquivo anexado` e `Pendente: falta confirmar o envio`) → toque em *Confirmar envio* (`Entrega recebida`). Alterne para *Prof. Ricardo Almeida* → *Ver entregas da atividade* e confira o mesmo arquivo, turma e horário.
2. **Reenvio válido e falha simulada:** Como *Mariana Costa*, na mesma atividade, anexe um segundo PDF e confirme (*Versão 2 válida* visível para o professor). Em seguida, anexe outro arquivo, marque *Simular falha de rede no reenvio* e confirme: a falha é informada e a *Versão 2* permanece válida para aluna e professor.
3. **Consulta de oferta encerrada (2026.1):** Em *Minhas turmas*, busque `Interação Humano-Computador de 2026.1` (ou acesse a aba *Turmas anteriores*), abra a *Turma B · 2026.1 · Encerrada* → *Materiais* → *Guia da disciplina e roteiro de avaliação (2026.1)*. O semestre `2026.1` permanece visível na leitura e novos envios continuam bloqueados.
4. **Solicitação de acesso (aprovada e recusada):** Como *Mariana Costa*, solicite acesso a *Sistemas Colaborativos* (`Pendente`). Alterne para *Ana Paula Ribeiro (Admin)*, abra o pedido e teste **Recusar** (mantém serviços indisponíveis) e **Aprovar** (libera exclusivamente *Sistemas Colaborativos*, mantendo *Computação Ubíqua* indisponível).
5. **Colaboração em grupo com autoria:** Como *Mariana Costa*, abra *Interações* → aba *Grupo* → abra a contribuição de *Lucas Alves de Sousa* (*Grupo Aurora*) e publique um comentário. A mensagem aparece na mesma discussão com autoria e horário, enquanto contribuições de grupos sem vínculo (*Grupo Órbita* e *Grupo Síntese*) não ficam visíveis.
6. **Leitura offline e aviso de ausência de cópia:** Em *Materiais* da *Turma A · 2026.2*, abra *Guia de análise heurística*, toque em *Salvar para acesso offline* e ative a chave *Cenário sem conexão*: o guia abre exibindo *Lendo cópia salva para acesso offline*. Volte e abra *Modelo 3C, comunicabilidade e sociabilidade* (sem cópia salva): o sistema exibe o aviso *Material não disponível offline*.

## Escopo funcional na simulação vs. comportamentos ilustrados

- **Funcionais em memória durante a sessão:** autenticação fictícia com validação de erro, troca entre perfis com estado sincronizado, busca por turma/semestre e busca de materiais restrita à turma, anexação com etapa intermediária pendente, confirmação de entrega e versionamento, falha simulada preservando versão anterior, cancelamento e publicação de atividade substituta, dúvidas vinculadas às atividades, isolamento de grupos por vínculo, calendário com retorno preservado à data, filtro de avisos por disciplina e aprovação/recusa administrativa por turma.
- **Apenas ilustrados (sem persistência externa):** não há backend, banco de dados nem upload/download binário real de PDFs; o conteúdo textual das páginas dos materiais é estático/simulado; o modo offline e a cópia salva são representados por estado local na sessão (ao recarregar a página do navegador ou acionar *Restaurar dados iniciais*, a simulação retorna ao estado original).
