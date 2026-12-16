# DOC-08 — Protótipo de baixa fidelidade

Wireframes textuais elaborados a partir dos percursos documentados e da interface existente. Servem para revisar ordem de leitura, posição das ações e estados antes de revisar componentes no Figma. Colchetes indicam controles. Letras indicam destinos. Os exemplos usam dados fictícios. [Mapa de navegação](../07-arquitetura-informacao/README.md)

```text
A · Entrar                          B · Minhas turmas
┌────────────────────────┐          ┌─────────────────────────────┐
│ APP-IHC / UEMA         │          │ Minhas turmas       [Buscar]│
│ E-mail institucional  │          │ [Atuais] [Anteriores]       │
│ [____________________]│          │ IHC · Turma A · 2026.2      │
│ Senha                  │          │ Em andamento       [Abrir]  │
│ [____________] [Mostrar]          │ Descobrir turmas            │
│ [Entrar]               │          │ Eng. de Software B          │
│ [Esqueceu a senha?]    │          │ [Solicitar acesso]          │
│ [Criar conta]          │          │ [Turmas] [Avisos] [Materiais]│
└────────────────────────┘          └─────────────────────────────┘

C · Serviços da turma               D · Atividade e entrega
┌────────────────────────┐          ┌─────────────────────────────┐
│ [Voltar] Serviços      │          │ [Voltar] Atividade          │
│ IHC · A · 2026.2       │          │ IHC · A · 2026.2            │
│ [Materiais]            │          │ Relatório da atividade      │
│ [Atividades]           │          │ Prazo 18/12/2026 às 23h59   │
│ [Interações]           │          │ [Selecionar arquivo]        │
│ [Calendário]           │          │ relatorio.pdf · Pendente    │
│ [Histórico]            │          │ [Enviar trabalho]           │
│ [Notificações]         │          │ [Ver histórico]             │
└────────────────────────┘          └─────────────────────────────┘

E · Material anterior               F · Discussão de grupo
┌────────────────────────┐          ┌─────────────────────────────┐
│ [Voltar] Materiais     │          │ [Voltar] Interações         │
│ IHC · B · 2026.1       │          │ IHC · A · 2026.2            │
│ Encerrada · Consulta   │          │ Relatório · Grupo Azul      │
│ [Buscar material]      │          │ Contribuição de Ana         │
│ Guia da disciplina     │          │ Texto da contribuição       │
│ [Abrir] [Salvar cópia] │          │ [Comentar contribuição]     │
│ Disponível offline     │          │ Respostas vinculadas        │
└────────────────────────┘          └─────────────────────────────┘

G · Conferência docente              H · Decisão de ingresso
┌────────────────────────┐          ┌─────────────────────────────┐
│ [Voltar] Entregas      │          │ [Voltar] Solicitação        │
│ IHC · A · 2026.2       │          │ Eng. de Software B · 2026.2 │
│ Relatório da atividade │          │ Solicitante: Ana            │
│ Ana · Versão válida    │          │ Ingresso pendente           │
│ relatorio.pdf          │          │ [Aprovar]                   │
│ Recebido às 20h41      │          │ [Recusar]                   │
│ [Abrir arquivo]        │          │ Decisão e horário           │
└────────────────────────┘          └─────────────────────────────┘
```

## Ensaio de navegação e revisão

| Percurso | Transição e variação de estado | Revisão documental |
|---|---|---|
| Enviar | A → B → C → D. Selecionar deixa o anexo pendente. Confirmar exibe espera e, em sucesso, recibo. Falha mantém eventual versão válida anterior. | Mostrar o prazo antes do seletor e renderizar o recibo no lugar do feedback pendente após confirmação. |
| Recuperar acervo | B → Anteriores → C → E. Após salvar, sair da turma e abrir Materiais salvos. Se a cópia sumiu, mostrar que não está disponível. | Exibir semestre na lista e no material. Mostrar disponibilidade offline somente com a cópia presente. |
| Colaborar | C → F. Abrir contribuição, escrever e publicar comentário. | Posicionar respostas abaixo da contribuição e mostrar grupo e atividade antes da ação. |
| Conferir entrega | C → Atividades → D na visão docente → G. Selecionar aluno e abrir o arquivo. | Destacar versão válida e horário junto ao arquivo. |
| Decidir ingresso | B → Solicitar acesso. Administrador abre Pedidos → H. Aluno volta a B para consultar o resultado. | Identificar a oferta e o estado antes da decisão e repetir esse contexto no retorno ao aluno. |

A inspeção acima avalia os wireframes em documentação. A validação da sequência em sessão com usuários permanece pendente. [Cenários de avaliação](../04-experiencia-usuario/README.md) · [Protótipo navegável de alta fidelidade](../10-prototipo-alta-fidelidade/README.md)
