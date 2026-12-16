# DOC-05 — Modelagem do sistema

## Atores e casos de uso

| Caso | Ator principal | Pré-condição | Resultado e alternativa |
|---|---|---|---|
| UC01 · Entrar | Aluno, professor ou administrador | Conta habilitada | Sessão iniciada e abertura da área do perfil. Credenciais inválidas mantêm o formulário. RF13. |
| UC02 · Obter ingresso | Aluno e administrador | Aluno autenticado, oferta elegível e sem pedido pendente duplicado | Administrador decide. A aprovação cria vínculo e a recusa é consultável pelo aluno. RF16. |
| UC03 · Enviar ou reenviar | Aluno | Vínculo com a oferta e atividade aberta no prazo | Recibo e atualização da versão válida. Em falha, eventual versão anterior continua válida. RF03, RF18. |
| UC04 · Conferir ou substituir atividade | Professor responsável | Atividade da sua oferta | Conferência do arquivo válido ou publicação de atividade com novo prazo, preservando os registros originais. RF12, RF17, RF18. |
| UC05 · Discutir atividade | Aluno e professor | Acesso à turma e ao grupo para discussão restrita | Respostas vinculadas à contribuição de origem. Fora do grupo, o acesso ao conteúdo restrito é negado. RF04, RF06. |
| UC06 · Consultar acervo | Aluno vinculado e professor responsável | Acesso à oferta ou cópia salva na conta para leitura local | Material localizado pela busca ou consultado a partir de turma encerrada. A leitura offline depende da cópia presente. RF01, RF08, RF10, RF15. |

## Modelo relacional simplificado

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : inicia
    USERS ||--o{ CLASSES : leciona
    USERS ||--o{ MEMBERS : integra
    CLASSES ||--o{ MEMBERS : possui
    USERS ||--o{ REQUESTS : solicita
    CLASSES ||--o{ REQUESTS : recebe
    CLASSES ||--o{ MATERIALS : reúne
    CLASSES ||--o{ ACTIVITIES : publica
    CLASSES ||--o{ TEAMS : organiza
    USERS ||--o{ TEAMS : participa
    ACTIVITIES ||--o{ MESSAGES : contextualiza
    USERS ||--o{ MESSAGES : escreve
    ACTIVITIES ||--o{ SUBMISSIONS : recebe
    USERS ||--o{ SUBMISSIONS : entrega
    SUBMISSIONS ||--o{ VERSIONS : preserva
    CLASSES ||--o{ NOTICES : reúne
    NOTICES ||--o{ NOTICE_READS : registra
    USERS ||--o{ NOTICE_READS : lê
```

- `classes` representa a oferta identificada por disciplina, turma e semestre. O esquema tem um professor responsável por oferta. A hierarquia conceitual curso ou programa → período → oferta consta na [visão de produto](../02-definicao-sistema/documento-visao/DOC-02-visao-produto.md).
- `members` liga o estudante à oferta. `requests` registra estado, responsável e momento da decisão. `teams` registra a participação de um usuário num grupo da oferta. Mensagens se vinculam à atividade e respostas podem apontar para a mensagem de origem.
- `submissions` é única por aluno e atividade. `versions` guarda os sucessivos arquivos. A referência composta garante que a versão válida pertença à própria entrega. A atividade substituta aponta para a original.
- `registrations` representa pedidos de cadastro. `password_codes` é usada pelos fluxos de senha inicial e recuperação. `notice_reads` registra leitura por aviso e usuário.

[Esquema inicial](../api/migrations/001.sql) · [Restrições e interações](../api/migrations/002.sql) · [Cadastro](../api/migrations/003.sql) · [Leituras](../api/migrations/004.sql)

## Sequência de envio e reenvio

```mermaid
sequenceDiagram
    actor Aluno
    participant App
    participant API
    participant Arquivos
    participant Banco
    Aluno->>App: Seleciona arquivo
    App-->>Aluno: Exibe anexo pendente
    Aluno->>App: Confirma envio
    App->>API: Envia arquivo e identificador da operação
    API->>Banco: Verifica acesso, oferta e prazo
    alt Envio aceito
        API->>Arquivos: Grava arquivo privado
        API->>Banco: Registra versão e confirma transação
        API-->>App: Retorna recibo
        App-->>Aluno: Exibe arquivo e horário
    else Operação recusada ou falha antes da confirmação
        API-->>App: Informa falha
        App-->>Aluno: Exibe erro e preserva eventual versão válida anterior
    end
```

Após o prazo, a atividade fica bloqueada para envio. Uma substituta aceita entregas em seu próprio prazo e tem histórico independente. [Implementação do envio](../api/submissions.ts) · [Atividades e substituição](../api/academic.ts)
