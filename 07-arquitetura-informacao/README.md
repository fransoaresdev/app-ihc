# DOC-07 — Arquitetura da informação

A oferta é a unidade de navegação do acervo e dos serviços. A estrutura acadêmica conceitual agrupa ofertas por curso ou programa e período letivo. No mobile, a entrada é pela lista de turmas, com pesquisa por identificação e separação entre atuais e anteriores. Dentro de cada serviço, disciplina, turma e semestre identificam o conteúdo. [Visão do produto](../02-definicao-sistema/documento-visao/DOC-02-visao-produto.md) · [Navegação mobile](../mobile/App.tsx)

## Mapa de navegação

```text
Entrar
├── Cadastro e recuperação de senha
├── Aluno e professor
│   ├── Minhas turmas
│   │   ├── Turmas atuais → Serviços da turma
│   │   ├── Turmas anteriores → Serviços em consulta
│   │   └── Descobrir turmas → Solicitar acesso e acompanhar estado (aluno)
│   ├── Avisos → Turma em andamento → Aviso → Conteúdo
│   ├── Materiais → Materiais da turma aberta ou Materiais salvos
│   └── Minha conta → Sair
└── Administrador
    ├── Pedidos → Solicitações de acesso → Decisão
    ├── Cadastros → Detalhe do cadastro → Decisão
    ├── Materiais → Materiais salvos
    └── Minha conta → Sair

Serviços da turma
├── Materiais → Busca → Detalhe → Salvar cópia
├── Atividades → Detalhe → Entregar (aluno) ou Conferir entregas (professor)
├── Interações → Atividade → Discussão
├── Calendário → Data → Atividade
├── Histórico → Atividade e registros de entrega
└── Notificações → Aviso → Conteúdo
```

## Percursos prioritários

| Objetivo | Caminho | Contexto a preservar |
|---|---|---|
| Enviar trabalho | Turmas atuais → Serviços da turma → Atividades → Detalhe → Anexar → Enviar | Oferta, atividade, prazo e estado da entrega. Se a origem for o calendário, preservar a data no retorno conforme a especificação do fluxo. |
| Localizar guia anterior | Turmas anteriores → Buscar por disciplina ou semestre → Selecionar oferta → Materiais → Buscar título → Abrir | Semestre e estado de consulta da oferta. Retorno deve permitir recuperar os resultados. |
| Comentar contribuição | Serviços da turma → Interações → Atividade → Contribuição → Comentar | Grupo, atividade, autoria e encadeamento. |
| Conferir versão válida | Serviços da turma → Atividades → Detalhe → Entregas → Selecionar aluno | Turma, atividade, aluno, arquivo vigente e horário. |
| Aprovar ingresso | Pedidos → Selecionar solicitação → Conferir aluno e turma → Decidir | A identidade da oferta precisa permanecer visível até a decisão. |
| Consultar arquivo offline | Salvar com rede → Materiais salvos → Abrir cópia da conta | Título, disciplina, turma, semestre e disponibilidade local. |

## Rótulos e regras de localização

- **Avisos** é a entrada global para selecionar uma turma em andamento. **Notificações** se refere aos avisos da turma aberta. O estado de leitura é por conta.
- **Turmas anteriores** agrupa ofertas encerradas. Identifique o semestre e o estado nos cards e no cabeçalho de contexto. A consulta preserva materiais e histórico.
- **Pedidos** trata de ingresso na turma. **Cadastros** trata de acesso à conta. **Pendente** precisa vir acompanhado do tipo de pedido ou da ação que falta.
- A lupa abre a busca no contexto vigente. Fechar a busca limpa o termo. Ao trocar de turma, carregue os dados da nova oferta. O protótipo web especifica retorno contextual por filtro, termo e data no roteador. A equivalência desses retornos no mobile faz parte da conferência em aparelho. [Roteador web](../10-prototipo-alta-fidelidade/src/router.mjs) · [Cabeçalho e busca](../docs/design-system.md#cabeçalho-das-telas-internas)
