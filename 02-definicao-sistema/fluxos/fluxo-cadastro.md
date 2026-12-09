# Cadastro de usuários

O APP-IHC permitirá o autocadastro de alunos e professores, sujeito à aprovação administrativa.

Fluxo conceitual:

```mermaid
flowchart TD
    A[Acessar aplicativo] --> B[Selecionar perfil]
    B --> C[Preencher cadastro]
    C --> D[Enviar solicitação]
    D --> E[Análise administrativa]
    E --> F{Cadastro aprovado?}
    F -->|Sim| G[Conta autorizada]
    F -->|Não| H[Cadastro recusado]
    G --> J[Informar decisão]
    H --> J
    J -->|Se aprovada| I[Autenticação]
```

Estados preliminares:

- Pendente.
- Aprovado.
- Recusado.
- Inativo.

Campos cadastrais propostos:

| Campo | Aluno | Professor |
|---|---|---|
| Nome completo | Sim | Sim |
| E-mail | Sim | Sim |
| Matrícula acadêmica | Sim | Não |
| Matrícula funcional | Não | Sim |
| Modalidade de pós-graduação | Sim | Sim |
| Curso ou programa | Sim | Sim |
| Senha | Sim | Sim |
| Confirmação de senha | Sim | Sim |
| Ciência do aviso de privacidade | Sim | Sim |

O protótipo usa dados fictícios. A proposta considera que professores podem atuar em mais de um curso ou programa. A verificação do vínculo institucional, os campos cadastrais e a criação inicial de contas administrativas seguem em [validação](../validacoes/pendencias.md).

Consulte o [DOC-02](../documento-visao/DOC-02-visao-produto.md).
