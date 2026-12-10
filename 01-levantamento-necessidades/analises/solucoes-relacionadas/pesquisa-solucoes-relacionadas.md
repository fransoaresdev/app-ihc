# Pesquisa documental de soluções relacionadas

**Consulta em 10/12/2026 · Etapa 01 · APP-IHC, PECS/UEMA**

## Objetivo e método

Pesquisa documental comparativa de caráter exploratório para identificar mecanismos relacionados às NU01 a NU16 e orientar hipóteses de interação para um protótipo mobile colaborativo da pós-graduação da UEMA. A seleção intencional combina a referência institucional (SIGUEMA), dois LMS com documentação mobile comparável (Moodle e Canvas), uma plataforma centrada no fluxo de turma (Classroom) e uma plataforma centrada no trabalho em equipe (Teams). Foram considerados pertinência ao contexto acadêmico, cobertura das necessidades, colaboração e disponibilidade de documentação pública. A seleção reúne exemplos de design e tem alcance limitado a essas cinco soluções.

A auditoria confrontou a matriz preliminar com manuais, centrais oficiais, relatórios, normas e publicações acadêmicas. Cada relação usa a necessidade do catálogo vigente, o recurso sustentado, a fonte catalogada e seus limites de versão, plataforma ou configuração. As dimensões foram cobertura funcional, navegação e qualidade da interação (Nielsen), usabilidade em contexto (ISO 9241-11), DCU (ISO 9241-210), acessibilidade (WCAG 2.2), colaboração (Modelo 3C e awareness), experiência mobile e limitações.

- **Funcionalidade documentada** é o que a fonte oficial sustenta no recorte indicado. **Observação direta** exigiria acesso ao produto e registro de contexto. A consulta às páginas de ajuda forneceu evidência documental.
- **Resultado empírico externo** é atribuído ao estudo original e ao seu recorte. Esta pesquisa empregou análise documental, sem avaliação heurística completa, experimento, revisão sistemática, sessões com usuários, inspeção autenticada ou medição técnica.
- **Interpretação analítica** relaciona mecanismos a IHC e ao Modelo 3C. **Hipótese de melhoria** é um efeito a investigar. **Proposta de design** é uma aplicação candidata no Figma. **Informação não verificada** registra a lacuna do corpus consultado.

[Catálogo de necessidades](../../DOC-01-levantamento-necessidades.md#catálogo-consolidado) · [Matriz e justificativas](matriz-comparativa-necessidades.md) · [Registro de fontes e bibliografia](registro-fontes-e-evidencias.md)

## Análise individual

| Solução e categoria | Recursos documentados | Interpretação de IHC, limites e aplicação candidata |
|---|---|---|
| **SR01 — SIGUEMA Acadêmico**, sistema de gestão acadêmica | Portais de discente e docente e Turma Virtual, com materiais, tarefas, fóruns, chat, notícias, plano de curso, notas e frequência. O índice institucional antigo menciona grupos, com acesso atual indisponível para conferência. S01–S05 | A organização institucional por turma é referência para o APP-IHC. Hierarquia, nomenclatura, percurso até materiais, estado das entregas e experiência mobile exigem investigação. Parte dos manuais foi consultada por trechos públicos. O guia discente usa o contexto de graduação e ensino remoto. Disponibilidade na pós-graduação e configuração atual exigem confirmação institucional. Os relatos do levantamento não identificam a origem dos problemas com precisão suficiente para atribuí-los ao SIGUEMA. |
| **SR02 — Moodle**, LMS | Cursos, materiais, tarefas, timeline, calendário, fóruns, wikis, mensagens, progresso, avisos e conteúdos offline. S06–S11 | A timeline torna prazos visíveis e pode reduzir a procura por pendências. Curso e wiki inspiram organização contextual e colaboração assíncrona. A instalação precisa habilitar o app. Versões, temas, extensões, planos e suporte de cada atividade afetam a experiência e a sincronização offline. |
| **SR03 — Canvas LMS**, LMS | Painel, cursos, módulos, To Do, calendário, envios, discussões, grupos, Inbox, preferências e consulta offline sob condições. S12–S16 | Abas e ações frequentes apoiam reconhecimento. O painel, os estados de tarefas e o calendário são referências candidatas. Web, Android e iOS têm diferenças, a exemplo do ingresso em grupo. Ferramentas externas e permissões podem mudar o caminho. O guia de tentativas trata de uma configuração específica. |
| **SR04 — Google Classroom**, plataforma educacional | Turmas, mural, materiais, tarefas, comentários, estados de entrega, calendário em computador, preferências por turma e offline selecionado no Android. S17–S21 | Mural e atividades organizam comunicação e ações escolares por contexto. A hipótese de simplificação do percurso de entrega deve ser testada. Anexos e coedição podem depender de Drive e editores Google. Planejador mobile e calendário Web têm coberturas diferentes. |
| **SR05 — Microsoft Teams for Education**, plataforma educacional colaborativa | Equipes de classe, canais, publicações, mensagens, materiais oficiais, compartilhamento, atividades, pesquisa de tarefas, estados e avisos. S22–S27 | Canais e feed dão visibilidade a eventos e contribuições. São referências para comunicação contextual, grupos e separação entre acervo oficial e colaborativo. Permissões e integrações dependem da instituição. A quantidade de recursos pode aumentar o esforço de navegação, hipótese a investigar. O offline documentado para o OneDrive pertence ao produto integrado. |

A comparação indica convergência na organização por turma ou curso, materiais e comunicação. A documentação distingue calendário, listas de tarefas, busca, histórico, confirmações e configuração por turma. Esses padrões informam a seleção de fluxos e o desenho de estados. A proposta do APP-IHC se fundamenta no contexto de pós-graduação da UEMA, na integração conceitual desses fluxos e na avaliação futura com usuários. A organização por oferta, curso ou programa e período preserva o papel complementar ao SIGUEMA. Notas, frequência, matrículas oficiais, integração institucional real e serviços operacionais ficam fora do escopo.

## Modelo 3C e awareness

A leitura dos recursos por dimensão é interpretação analítica baseada em R05. Comunicação apoia a troca de mensagens, coordenação organiza pessoas, ações e prazos, e cooperação envolve atuação em um espaço compartilhado, como revisar ou construir conteúdo em conjunto. Awareness é a percepção sobre participantes, contribuições e mudanças que sustenta as três dimensões.

| Solução | Comunicação | Coordenação | Cooperação e limites |
|---|---|---|---|
| SR01 | Notícias, fóruns, chat | Tarefas e organização por turma | Discussões podem sustentar construção coletiva. Distribuir materiais oficiais é compartilhamento informacional. S01–S04 |
| SR02 | Fóruns e mensagens | Timeline, calendário e atividades | Wiki editável e fóruns podem sustentar produção em grupo. S06–S09 |
| SR03 | Inbox e discussões | Calendário e To Do | Grupos e discussões. Colaborações especializadas podem abrir ferramentas externas. S13 |
| SR04 | Mural e comentários | Tarefas, prazos e estados | Discussões na turma, com coedição via ferramentas Google integradas. S17, S19–S21 |
| SR05 | Canais, mensagens e publicações | Equipes, tarefas e avisos | Arquivos em canais e colaboração com ferramentas Office integradas. S22–S24 |

```mermaid
flowchart TD
    A["Awareness: eventos, contribuições e estados (NU06, NU07, NU08, NU13, NU14)"]
    C["Comunicação: comunicados, perguntas e respostas (NU05, NU07, NU08)"]
    O["Coordenação: atividades, prazos e entregas (NU04, NU06, NU11, NU13, NU14)"]
    P["Cooperação: contribuições e construção coletiva (NU01, NU08)"]
    A -. apoia .-> C
    A -. apoia .-> O
    A -. apoia .-> P
    C --> O
    O --> P
    P --> C
```

No APP-IHC, um aviso de nova contribuição pode abrir a discussão (comunicação), um estado de entrega ajuda a acompanhar a atividade (coordenação) e a indicação de autoria e contexto ajuda a recuperar contribuições (cooperação).

## IHC e avaliação futura

| ID | Heurística de Nielsen (R03) | Referência documental ou hipótese | Aplicação candidata |
|---|---|---|---|
| H01 | Visibilidade do estado do sistema | Timeline e estado de submissão (S07, S15) | Mostrar prazos, situações e retorno de ações. |
| H02 | Correspondência com o mundo real | Turma e disciplina (S02, S17) | Empregar termos familiares à pós-graduação. |
| H03 | Controle e liberdade do usuário | Preferências por turma e reenvio (S18, S20) | Permitir ajustar avisos, cancelar e corrigir quando o fluxo admitir. |
| H04 | Consistência e padrões | Navegação por abas e padrões de acesso (S12, S13) | Reusar rótulos, componentes e padrões do Design System. |
| H05 | Prevenção de erros | Passo de confirmação de envio (S20) | Oferecer revisão de arquivo e atividade antes de confirmar. |
| H06 | Reconhecimento em vez de memorização | Painel e listas (S07, S12) | Exibir tarefas, disciplina e ações no contexto. |
| H07 | Flexibilidade e eficiência | Filtro de cursos e busca de tarefas (S07, S22) | Oferecer pesquisa e caminhos curtos para o conteúdo recorrente. |
| H08 | Design estético e minimalista | Organização por mural e área de atividades (S17, S21) | Priorizar tarefas frequentes e reduzir ações secundárias na tela. |
| H09 | Reconhecimento, diagnóstico e recuperação de erros | Falhas de envio e rede são hipóteses de inspeção | Informar causa provável e permitir nova tentativa com os dados preservados na simulação. |
| H10 | Ajuda e documentação | Guias de entrega e leitor de tela (S20, S21) | Oferecer orientação curta, disponível no contexto da tarefa. |

A ISO 9241-11 (R01) situa usabilidade no contexto de pessoas, objetivos e condições de uso. A **eficácia** pode ser examinada pela conclusão correta das tarefas. A **eficiência** relaciona resultados a tempo, interações e esforço. A **satisfação** pode reunir relato subjetivo e SUS (R06) como medida de percepção de usabilidade. O **contexto** inclui perfis acadêmicos, dispositivos, repertório e conectividade. A ISO 9241-210 (R02) orienta compreender o contexto, identificar necessidades, produzir soluções e avaliá-las iterativamente com usuários. As [metas preliminares da NU09](../revisao-necessidades-NU01-NU10.md#indicadores-candidatos-de-avaliação) continuam candidatas, inclusive as metas quantitativas.

## Experiência mobile

D, P, NV e RA seguem a legenda da matriz. O recorte Canvas Student corresponde a iOS 8.14 e Android 8.12 (S13). Moodle usa as páginas para LMS 5.1 e o aplicativo oficial (S06–S09). Google e Microsoft documentam Android e iOS sem fixar o build (S17–S27). A versão da instalação SIGUEMA e a plataforma mobile não foram confirmadas nos guias institucionais (S01–S05).

| Critério mobile | SIGUEMA | Moodle | Canvas | Classroom | Teams |
|---|---|---|---|---|---|
| App específico | NV | D S06 | D S12 | D S17 | D S22 |
| Materiais | NV | D S06 | D S13 | D S17, alguns anexos via Drive | D S22 |
| Entrega no app | NV | D S08, depende do tipo | D S13 | D S17 | D S22 |
| Atividades pendentes | NV | D S07 | D S13 | D S17 | D S22 |
| Calendário | NV | D S07 | D S13 | P S17/S19, planejador nativo e Google Calendar integrado, com calendário próprio apenas no computador | NV S22/S24, cliente mobile sem confirmação |
| Notificações | NV | D S07 | D S13, lembretes | D S18 | D S22 |
| Offline | NV | D S06/S08, conteúdo suportado | P S13, sincronização habilitada | P S17, conteúdo selecionado no Android | NV no Teams, S27 documenta OneDrive Android |
| Desempenho | RA | RA | RA | RA | RA |

No Figma podem ser simulados navegação, carregamento, progresso, falha, recuperação, consulta offline e confirmação. Latência, velocidade de transferência, consumo de dados, concorrência, disponibilidade e compatibilidade técnica com tecnologias assistivas exigem implementação e avaliação apropriadas.

## Acessibilidade

| Solução | Evidência e alcance | Limite |
|---|---|---|
| SR01 | S01–S05, documentação de uso dos portais | Relatório de conformidade específico não localizado no corpus. |
| SR02 | S10, avaliação externa de 13 telas do Moodle App em Android e iOS selecionados, de março a maio de 2023, com WCAG 2.1 AA e WCAG-EM | Recorte amostral e histórico, sujeito a alterações de versão, conteúdo, temas e extensões. |
| SR03 | S14, catálogo oficial aponta relatório Canvas LMS VPAT | Versão, teor e alcance no app ainda não verificados. |
| SR04 | S21, orientação a alunos sobre leitor de tela em computador | O guia cobre operações específicas na Web. Acessibilidade mobile e conformidade geral exigem verificação. |
| SR05 | S25, orientações de tecnologias assistivas para atividade recente | O guia trata do Teams. Fluxos educacionais com tarefas e arquivos precisam de avaliação própria. |

Os IDs abaixo indexam os critérios já descritos na [revisão da NU09](../revisao-necessidades-NU01-NU10.md#diretrizes-preliminares-de-acessibilidade). São candidatos para design e rastreabilidade.

| ID | Elemento da revisão NU09 | Necessidades | Referência |
|---|---|---|---|
| DA01 | Contraste de texto comum | NU09 | R04 1.4.3, 4,5:1 |
| DA02 | Contraste de texto grande | NU09 | R04 1.4.3, 3:1 |
| DA03 | Contraste de componentes relevantes | NU09 | R04 1.4.11, 3:1 quando aplicável |
| DA04 | Áreas de toque | NU02, NU09 | R07, 48 × 48 dp recomendados |
| DA05 | Cores | NU09 | R04 1.4.1 |
| DA06 | Ícones e identificação textual | NU03, NU09 | R04 2.4.6 e 3.3.2, conforme o elemento |
| DA07 | Tipografia | NU09 | R04 1.3.1 como referência para hierarquia semântica e revisão visual de legibilidade |
| DA08 | Formulários e erros | NU04, NU09 | R04 3.3.1–3.3.3, conforme aplicabilidade |
| DA09 | Nomes acessíveis, ordem de leitura e foco | NU09 | R04 1.3.2, 2.4.3 e 4.1.2 |
| DA10 | Navegação | NU03, NU09 | R04 3.2.3–3.2.4 |

WCAG 2.2 trata de conteúdo web. O critério AA 2.5.8 usa 24 × 24 pixels CSS e tem exceções, enquanto 48 dp é uma recomendação Android. O Figma permite revisar propriedades visuais, sequência prevista e estados simulados. Semântica, foco real, compatibilidade assistiva e conformidade integral dependem de verificação técnica.

## Oportunidades candidatas

| ID | Proposta para investigar no Figma | Referências | Necessidades |
|---|---|---|---|
| OP01 | Centralização por oferta de disciplina | SR01 S01/S02, SR02 S06 | NU01 |
| OP02 | Experiência prioritariamente mobile | SR03 S13, SR04 S17 | NU02, NU09 |
| OP03 | Navegação simplificada, com busca pelo contexto acadêmico | SR03 S12, SR04 S21, SR02 S07 e SR05 S22 | NU03, NU12 |
| OP04 | Entrega com retorno explícito e histórico consultável | SR04 S20 e SR03 S13/S15 | NU04, NU13, NU14 |
| OP05 | Comunicação acadêmica contextualizada | SR05 S22/S23 | NU05 |
| OP06 | Painel consolidado de atividades e prazos | SR02 S07 e SR03 S13 | NU06, NU11 |
| OP07 | Avisos centralizados e preferências por disciplina | SR03 S16 e SR04 S18 | NU07, NU16 |
| OP08 | Colaboração e memória coletiva | SR02 S06 e SR05 S23 | NU08 |
| OP09 | Consulta offline e retorno visível durante espera ou falha | SR02 S06/S08 | NU10, NU15 |
| OP10 | Acessibilidade e consistência visual | R04, SR02 S10 e SR03 S14 | NU09 |

## Rastreabilidade das propostas

Cada linha é um vínculo candidato de design. As evidências detalhadas por solução estão na matriz, e decisões e módulos são os do [registro de decisões](../../../02-definicao-sistema/decisoes/registro-decisoes.md), do [escopo do produto](../../../02-definicao-sistema/escopo/escopo-produto.md#módulos) e da [matriz da Etapa 02](../../../02-definicao-sistema/rastreabilidade/matriz-rastreabilidade.md). O traço indica que não há vínculo direto selecionado para a linha.

| Necessidade | Solução e fonte | OP | Heurísticas e dimensões | DA | Módulos | Decisões |
|---|---|---|---|---|---|---|
| NU01 | SR01 S01/S02, SR02 S06 | OP01 | H02, H06. Cooperação quando há contribuição coletiva | — | MOD02, MOD03 | DEC15 |
| NU02 | SR03 S13, SR04 S17 | OP02 | H04, H07 | DA04 | MOD02, MOD03 | DEC03 |
| NU03 | SR03 S12, SR04 S21 | OP03 | H02, H04, H06, H08, H10 | DA06, DA10 | MOD02, MOD07 | DEC03, DEC15 |
| NU04 | SR04 S20, SR03 S13 | OP04 | H03, H05, H09. Coordenação | DA08 | MOD04, MOD05 | DEC16 |
| NU05 | SR05 S22/S23 | OP05 | H02, H06. Comunicação | — | MOD08 | DEC15 |
| NU06 | SR02 S07, SR03 S13 | OP06 | H01, H06. Coordenação e awareness | — | MOD04, MOD06 | DEC15 |
| NU07 | SR03 S13, SR04 S18 | OP07 | H01, H03. Comunicação e awareness | — | MOD10 | — |
| NU08 | SR02 S06, SR05 S23 | OP08 | H06, H07. Comunicação, cooperação e awareness | — | MOD08, MOD09 | DEC16 |
| NU09 | SR02 S10, SR03 S14, R04 | OP02, OP10 | H04, H08, H09, H10 | DA01 a DA10 | MOD01 a MOD13, transversal | DEC03, DEC14 |
| NU10 | SR02 S08, como referência para estados offline | OP09 | H01, H09. Eficiência percebida | — | MOD11, exemplo de simulação transversal | DEC10, DEC11, DEC14 |
| NU11 | SR03 S13 | OP06 | H01, H06. Coordenação | — | MOD06 | — |
| NU12 | SR02 S07, SR05 S22, coberturas parciais | OP03 | H06, H07 | — | MOD07 | — |
| NU13 | SR03 S13/S15, por tarefa | OP04 | H01, H06. Coordenação e awareness | — | MOD05 | DEC16 |
| NU14 | SR04 S20, SR03 S15 | OP04 | H01, H05. Coordenação e awareness | — | MOD04, MOD05 | — |
| NU15 | SR02 S06/S08 | OP09 | H01, H09 | — | MOD03, MOD11 | DEC10, DEC11 |
| NU16 | SR04 S18, SR03 S16 | OP07 | H03, H04 | — | MOD10 | — |

## Situação documental

A pesquisa atende documentalmente à atividade comparativa. As cinco soluções foram analisadas com documentos oficiais suficientes para comparar seus mecanismos. Os trechos dos manuais da UEMA, a edição do VPAT do Canvas e as lacunas NV ficam registrados para conferência complementar. A [auditoria da entrega](auditoria-pesquisa.md) registra os critérios e as pendências. A etapa 01 segue em andamento e as propostas aguardam validação e revisão do responsável.
