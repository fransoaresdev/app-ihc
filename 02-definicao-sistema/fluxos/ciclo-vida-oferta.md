# Ciclo de vida das ofertas

Estados propostos:

```mermaid
flowchart LR
    A[Planejada] --> B[Ativa]
    B --> C[Encerrada]
```

### Planejada

Oferta em preparação.

### Ativa

Oferta disponível para atividades acadêmicas e colaboração, respeitando as permissões dos usuários.

### Encerrada

Oferta arquivada para consulta de conteúdos e histórico acadêmico.

Os alunos autorizados manterão acesso aos materiais e ao histórico de suas entregas, sem possibilidade de realizar novas entregas ou publicações.

Matriz preliminar:

| Funcionalidade | Ativa | Encerrada |
|---|---|---|
| Consultar materiais | Sim | Sim |
| Baixar materiais | Sim | Sim |
| Consultar materiais offline | Sim | Sim |
| Consultar atividades | Sim | Sim |
| Consultar histórico de entregas | Sim | Sim |
| Consultar comunicados anteriores | Sim | Sim |
| Pesquisar conteúdos | Sim | Sim |
| Enviar trabalhos | Sim | Não |
| Publicar materiais | Sim | Não |
| Cadastrar atividades | Sim | Não |
| Publicar comunicados | Sim | Não |
| Participar de novas discussões | Sim | Não |
| Solicitar ingresso | Sim | Não |

A matriz detalha a proposta de arquivamento com consulta. Os acessos pressupõem o perfil e o vínculo autorizados. O histórico do aluno contém as situações de suas entregas, sem notas ou avaliações quantitativas.

Seguem em [validação](../validacoes/pendencias.md) o responsável pelo encerramento, a escolha entre encerramento manual ou automático, a reabertura, a retenção dos conteúdos, o tratamento de solicitações pendentes e o acesso de professores às ofertas encerradas.

Consulte o [DOC-02](../documento-visao/DOC-02-visao-produto.md).
