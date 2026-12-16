# DOC-06 — Arquitetura do sistema

```mermaid
flowchart LR
    Pessoa["Aluno, professor ou administrador"] --> App["Cliente React Native / Expo"]
    App --> Local["SecureStore e cópias locais por conta"]
    App -->|HTTP REST em desenvolvimento / HTTPS na entrega| API["Node.js / Express"]
    API --> Banco["MySQL / InnoDB"]
    API --> Arquivos["Armazenamento privado de arquivos"]
    API --> Email["Serviço de e-mail"]
```

| Componente | Responsabilidade | Referência |
|---|---|---|
| Cliente móvel | Login, navegação por perfil, contexto de oferta, feedback de operações e acesso às cópias locais. | [App](../mobile/App.tsx) · [Cliente HTTP](../mobile/api.ts) · [Materiais salvos](../mobile/Saved.tsx) |
| API | Autenticar sessão, autorizar por perfil, vínculo e grupo e aplicar prazo e estado da oferta. | [Rotas](../api/app.ts) · [Acesso](../api/access.ts) |
| MySQL | Persistir vínculos, solicitações, conteúdo, interações e versões. Transações confirmam as alterações de entrega e ingresso. | [Banco](../api/db.ts) · [Entregas](../api/submissions.ts) |
| Arquivos privados | Guardar binários de materiais e entregas. A API valida acesso antes de servir o conteúdo. | [Armazenamento](../api/files.ts) |
| E-mail | Enviar senha inicial ou código de recuperação quando configurado. | [Contas](../api/accounts.ts) |

## Autorizações por contexto

| Operação | Condição |
|---|---|
| Consultar oferta restrita | Aluno vinculado ou professor responsável no contexto da oferta. Turmas encerradas preservam a consulta autorizada. |
| Enviar trabalho | Aluno vinculado, oferta aberta e atividade disponível dentro do prazo. |
| Publicar e conferir entregas | Professor responsável pela oferta. O aluno consulta o próprio histórico. |
| Acompanhar e decidir ingresso | Aluno acompanha o próprio pedido. Administrador acadêmico registra a decisão. Cadastro e ingresso são operações distintas. |
| Ler e responder em grupo | A discussão de grupo é delimitada por turma, atividade e participação no grupo, inclusive para o professor. |

## Colaboração e simulação

| Dimensão | Como aparece | Fluxo de informação |
|---|---|---|
| Comunicação | Dúvidas, respostas e comentários | Mensagem segue para a atividade de origem. O retorno da API inclui autoria e encadeamento. |
| Coordenação | Calendário, prazo, entrega e substituição | O prazo publicado orienta o aluno. A confirmação da entrega atualiza o histórico e a conferência docente. |
| Cooperação | Contribuições e comentários do grupo | O conteúdo produzido fica disponível aos integrantes autorizados no contexto da atividade. |
| Percepção | Avisos e recibos | O aviso leva ao conteúdo e a leitura fica associada à conta. O recibo informa o recebimento pelo sistema. |

Para simular o percurso em alta fidelidade, use dados fictícios e transições explícitas, como pedido pendente → decisão → acesso e anexo pendente → confirmação → recibo. A persistência e os controles reais cabem ao app e à API. No protótipo web, upload e offline são simulados. Na implementação, banco e disco são recursos distintos. Uma interrupção pode deixar um arquivo privado sem referência, conforme a documentação operacional. A validação em aparelhos, a entrega real de e-mail e a conferência do Figma no ambiente de entrega permanecem pendentes. [Protótipo web](../10-prototipo-alta-fidelidade/README.md) · [Implementação](../IMPLEMENTACAO.md) · [Evidências e limites](../docs/fechamento-artigo.md)
