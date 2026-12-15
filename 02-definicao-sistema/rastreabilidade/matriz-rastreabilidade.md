# Matriz preliminar de rastreabilidade

As relações indicam como as decisões e regras apoiam cada necessidade. Regras e relações permanecem preliminares. [Necessidades](../../01-levantamento-necessidades/DOC-01-levantamento-necessidades.md) · [Decisões](../decisoes/registro-decisoes.md) · [Perfis](../perfis/perfis-usuarios.md) · [Módulos](../escopo/escopo-produto.md) · [Regras](../regras-negocio/regras-preliminares.md)

| Necessidade | Decisões | Perfis | Módulos | Regras relacionadas | IHC |
|---|---|---|---|---|---|
| NU01 | DEC15 | PER01, PER02 | MOD02, MOD03 (principais) | RN30, RN34, RN37 | Arquitetura da informação por oferta. |
| NU02 | DEC03, DEC10 | PER01, PER02 | Transversal aos módulos mobile aplicáveis, incluindo MOD02 a MOD10 | — | Contexto de uso mobile e eficiência. |
| NU03 | DEC03, DEC15 | PER01, PER02 | MOD02, MOD07 (principais), com aplicação transversal à navegação | RN30, RN44 | Reconhecimento e consistência na navegação. |
| NU04 | DEC03, DEC04, DEC15, DEC16 | PER01, PER02 | MOD04, MOD05 (principais), MOD06, MOD10 (complementares) | RN34, RN37, RN39, RN41 | Prevenção de erros e coordenação da entrega. |
| NU05 | DEC03, DEC04, DEC15, DEC16 | PER01, PER02 | MOD08 (principal), MOD09, MOD10 (complementares) | RN34, RN37, RN42 | Comunicação no Modelo 3C e clareza do interlocutor. |
| NU06 | DEC03, DEC15, DEC16 | PER01, PER02 | MOD04, MOD06 (principais), MOD05, MOD10 (complementares) | RN30, RN34, RN37, RN39, RN41 | Coordenação por prazos e períodos. |
| NU07 | DEC03, DEC10, DEC15, DEC16 | PER01, PER02 | MOD10 (principal), MOD03, MOD04, MOD08 (complementares), transversal aos módulos que originam avisos | RN07, RN17, RN34, RN37 | Visibilidade de avisos e atenção ao contexto. |
| NU08 | DEC03, DEC04, DEC15, DEC16 | PER01, PER02 | MOD09 (principal), MOD02, MOD03, MOD07, MOD08, MOD10 (complementares) | RN34, RN37, RN42 | Cooperação e sociabilidade. |
| NU09 | DEC03, DEC14 | PER01 a PER03 | MOD01 a MOD13 | RN26, RN44 como exemplos | Acessibilidade, comunicabilidade e usabilidade transversais. |
| NU10 | DEC03, DEC10, DEC11, DEC14 | PER01 a PER03 | MOD01 a MOD13 (transversal), MOD11 (complementar para consulta offline) | — | Eficiência percebida e contexto de uso. Desempenho técnico fora da avaliação do protótipo. |
| NU11 | — | PER01, PER02 | MOD06 | — | Visibilidade de prazos e coordenação. |
| NU12 | — | PER01, PER02 | MOD07 | — | Arquitetura da informação e eficiência de busca. |
| NU13 | DEC16 | PER01, PER02 | MOD05 | RN34, RN39, RN40, RN45 | Visibilidade do histórico e de estados. |
| NU14 | — | PER01, PER02 | MOD04, MOD05 | — | Feedback distinto para recebimento e visualização. |
| NU15 | DEC10, DEC11 | PER01 | MOD03, MOD11 | — | Contexto sem rede e visibilidade da disponibilidade. |
| NU16 | — | PER01, PER02 | MOD10 | — | Controle do usuário sobre os avisos. |

O traço indica ausência de decisão ou RN específica diretamente associada. A cobertura transversal de NU09 e NU10 se aplica à interação e deixa a origem das capacidades administrativas preservada.

A [matriz do QV01](../../01-levantamento-necessidades/questionarios/matriz-rastreabilidade-questionario.md) vincula as 16 necessidades às perguntas de frequência, importância e priorização e registra limites de cobertura. Os resultados e pareceres permanecem pendentes.

## Evidências e oportunidades da pesquisa comparativa

O [complemento de rastreabilidade](../../01-levantamento-necessidades/analises/solucoes-relacionadas/pesquisa-solucoes-relacionadas.md#rastreabilidade-das-propostas) relaciona NU01 a NU16 a evidências de SR01 a SR05, oportunidades OP01 a OP10, diretrizes DA01 a DA10, heurísticas de Nielsen, Modelo 3C, módulos e decisões pertinentes. A [matriz comparativa](../../01-levantamento-necessidades/analises/solucoes-relacionadas/matriz-comparativa-necessidades.md) apresenta a cobertura e seus limites. Os vínculos de design têm status candidato.

## Relações entre necessidades

Os vínculos adicionais abaixo derivam da [revisão do responsável](../../01-levantamento-necessidades/analises/revisao-necessidades-NU01-NU10.md) e têm status preliminar. A primeira coluna identifica a necessidade principal para cada linha. Os vínculos são complementares, inclusive quando uma necessidade tem aplicação transversal. As relações originais de NU11 a NU16 permanecem no [DOC-01](../../01-levantamento-necessidades/DOC-01-levantamento-necessidades.md).

| Principal | Complementares | Justificativa |
|---|---|---|
| NU01 | NU03, NU12, NU15 | A estrutura por oferta facilita a navegação e busca e dá contexto aos materiais disponíveis offline. |
| NU02 | NU03, NU04, NU09, NU10, NU15 | Navegação, entrega, usabilidade, percepção de espera e acesso offline afetam o acesso pelo celular. |
| NU03 | NU01, NU02, NU09, NU12 | Organização e pesquisa reduzem percursos e complementam a navegação mobile acessível. |
| NU04 | NU02, NU06, NU07, NU11, NU13, NU14 | O envio mobile se relaciona a prazos, calendário, avisos, histórico e confirmação de entrega. |
| NU05 | NU06, NU07, NU08, NU12, NU16 | Comunicados podem informar prazos, gerar avisos configuráveis e ser recuperados por pesquisa, em interface compartilhada com discussões. |
| NU06 | NU04, NU07, NU11, NU13, NU14, NU16 | O planejamento combina prazos e calendário com situações de entrega, confirmações e preferências de lembretes. |
| NU07 | NU01, NU04, NU05, NU06, NU11, NU16 | Publicações, entregas, comunicados e prazos são eventos candidatos a avisos, sujeitos a preferências. |
| NU08 | NU01, NU03, NU05, NU07, NU12 | A organização, navegação e pesquisa permitem recuperar contribuições. Comunicação e avisos apoiam a participação. |
| NU09 | NU02, NU03, NU10, NU12 | Acessibilidade, navegação, pesquisa e clareza de espera influenciam a qualidade da interação mobile. |
| NU10 | NU01, NU02, NU04, NU09, NU15 | Volume de conteúdo, transferências e condições de rede influenciam acesso mobile, entregas e percepção de desempenho. |

## Capacidades operacionais e delimitações

| Capacidade ou delimitação sem origem direta em uma NU | Origem rastreável |
|---|---|
| Cadastro, aprovação e autenticação | DEC05 a DEC07, PER01 a PER03, MOD01 e MOD13, RN11 a RN28. Direcionamento de projeto e condições operacionais de acesso. |
| Solicitação, aprovação e gestão de vínculos | DEC08 e DEC09, PER01 a PER03, MOD02 e MOD13, RN01 a RN10 e RN35. Direcionamento de projeto e controle operacional de ingresso. |
| Gestão da estrutura acadêmica e de permissões | DEC01, DEC02, DEC04 e DEC15, PER03, MOD13, RN24, RN29 a RN34, RN36 e RN37. Direcionamento e responsabilidades operacionais. |
| Encerramento e acervo em consulta | DEC16, MOD02 a MOD05, RN38 a RN46. Diretriz de projeto que complementa o acesso a materiais e histórico. |
| Gestão do perfil | DEC04, PER01 a PER03 e MOD12. Capacidade operacional derivada dos perfis. |
| Exclusões de notas, frequência e integração real | DEC12 e DEC13. Delimitações do projeto. |

