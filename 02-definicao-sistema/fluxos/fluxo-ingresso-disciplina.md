# Ingresso em ofertas de disciplinas

O aluno deverá localizar uma oferta de disciplina e solicitar ingresso.

A solicitação poderá ser aprovada ou recusada pelo professor responsável ou por um administrador autorizado.

A aprovação de apenas um dos responsáveis será suficiente para efetivar o vínculo.

Fluxo conceitual:

```mermaid
flowchart TD
    A[Aluno autenticado] --> B[Localizar oferta da disciplina]
    B --> C[Solicitar ingresso]
    C --> D[Aguardar análise]
    D --> E[Professor responsável ou administrador]
    E --> F{Solicitação aprovada?}
    F -->|Sim| G[Efetivar vínculo]
    F -->|Não| H[Recusar solicitação]
    G --> I[Liberar acesso aos conteúdos]
    H --> J[Informar decisão ao aluno]
```

Estados preliminares:

- Pendente.
- Aprovada.
- Recusada.
- Cancelada.

O vínculo no aplicativo não representa matrícula acadêmica oficial na UEMA.

O cancelamento de solicitações pendentes e a revogação de vínculos são propostas preliminares.

Consulte o [DOC-02](../documento-visao/DOC-02-visao-produto.md).
