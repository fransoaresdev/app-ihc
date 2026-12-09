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

A matriz representa uma proposta de detalhamento da decisão de arquivamento com consulta.


- Responsável pelo encerramento.
- Encerramento manual ou automático.
- Possibilidade de reabertura.
- Prazo de retenção dos conteúdos.
- Comportamento das solicitações pendentes no encerramento.
- Acesso de professores às ofertas encerradas.


Os acessos indicados na matriz pressupõem o perfil e o vínculo autorizados. A disponibilidade para professores em ofertas encerradas segue em validação. O histórico do aluno contém as situações de suas entregas, sem notas ou avaliações quantitativas.

Consulte o [DOC-02](../documento-visao/DOC-02-visao-produto.md).
