# DOC-01 Levantamento de Necessidades

**Versão 1.4 · 10/12/2026 · Etapa 01 em andamento**

O APP-IHC é um projeto acadêmico de Interação Humano-Computador do PECS/UEMA. O ambiente mobile colaborativo apoia alunos e professores no acesso, na organização e no compartilhamento de materiais acadêmicos, no acompanhamento de atividades e na comunicação. Sua função é complementar ao SIGUEMA.

## Objetivo, público e metodologia

O levantamento identifica e organiza as necessidades dos alunos e professores da pós-graduação lato sensu e stricto sensu da UEMA para orientar o protótipo interativo no Figma. Administradores são um perfil definido para a gestão do aplicativo e podem ser incluídos na validação de tarefas específicas.

A consolidação usou análise documental do [levantamento preliminar](APP-IHC_Necessidades_do_Sistema.pdf), do [DOC-02](../02-definicao-sistema/documento-visao/DOC-02-visao-produto.md) e do relato do responsável fornecido para a revisão. O trabalho registrou os problemas selecionados, descreveu impactos potenciais e verificou vínculos com decisões, módulos e regras preliminares. A data da revisão original, os instrumentos e os resultados empíricos com usuários não estão documentados nos materiais consultados. [Registro da revisão com o responsável](validacoes/registro-revisao-responsavel.md)

## Catálogo consolidado

| Categoria | Código | Necessidade |
|---|---|---|
| Conteúdo e acesso acadêmico | NU01 | Centralizar as informações e os materiais acadêmicos por disciplina. |
| Conteúdo e acesso acadêmico | NU02 | Facilitar o acesso aos conteúdos acadêmicos por dispositivos móveis. |
| Conteúdo e acesso acadêmico | NU15 | Consultar materiais acadêmicos previamente baixados, mesmo sem conexão com a internet. |
| Navegação e pesquisa | NU03 | Simplificar a navegação e a localização de informações. |
| Navegação e pesquisa | NU12 | Localizar rapidamente materiais, disciplinas e documentos por palavras-chave. |
| Atividades e entregas | NU04 | Facilitar o envio e o recebimento de trabalhos acadêmicos. |
| Atividades e entregas | NU13 | Acompanhar o histórico de trabalhos enviados e suas respectivas situações. |
| Atividades e entregas | NU14 | Obter confirmação confiável do envio e do recebimento de trabalhos acadêmicos. |
| Comunicação e colaboração | NU05 | Melhorar a comunicação entre alunos e professores. |
| Comunicação e colaboração | NU08 | Promover a colaboração e o compartilhamento de conhecimentos entre alunos. |
| Organização e notificações | NU06 | Facilitar o acompanhamento de atividades e prazos de entrega. |
| Organização e notificações | NU07 | Receber notificações sobre atividades, materiais e comunicados importantes. |
| Organização e notificações | NU11 | Visualizar de forma organizada as atividades acadêmicas e os respectivos prazos em um calendário. |
| Organização e notificações | NU16 | Personalizar o recebimento de notificações conforme as disciplinas de interesse. |
| Qualidade da interação | NU09 | Proporcionar uma experiência de uso intuitiva, acessível e eficiente. |
| Qualidade da interação | NU10 | Garantir um desempenho adequado em dispositivos móveis. |

## Revisão e situação da validação

NU01 a NU10 foram identificadas e revisadas com o responsável. A prioridade sugerida é alta. A origem de NU11 a NU16 e a validação com usuários foram relatadas pelo responsável, com instrumentos e resultados ainda indisponíveis para conferência. Validação empírica documentada, priorização formal e aprovação formal permanecem pendentes. [Registro de origem e validação](validacoes/registro-validacao.md)

A [revisão detalhada de NU01 a NU10](analises/revisao-necessidades-NU01-NU10.md) reúne problemas relatados, impactos potenciais, descrições e propostas. A [análise de IHC](analises/analise-necessidades.md) reúne a fundamentação e preserva o detalhamento de NU11 a NU16. As [62 questões preliminares](analises/propostas-preliminares.md) seguem abertas.

## Matriz de rastreabilidade

| Principal | Complementar | Relação |
|---|---|---|
| NU02 | NU15 | O acesso mobile geral inclui a consulta em uma condição específica de conectividade, restrita aos materiais já baixados. |
| NU03 | NU12 | A navegação organiza os caminhos entre conteúdos e a pesquisa oferece acesso direto por palavras-chave. |
| NU04 | NU13 | O fluxo de entrega trata da ação de enviar e receber, enquanto o histórico permite consultar entregas anteriores e suas situações. |
| NU04 | NU14 | A confirmação informa o resultado de uma tentativa de entrega. O recebimento pelo sistema e a eventual visualização pelo professor são eventos distintos. |
| NU06 | NU11 | O calendário complementa o acompanhamento com uma visão das atividades e dos prazos por data. |
| NU07 | NU16 | O usuário pode ajustar as notificações às disciplinas de interesse. |

A [matriz consolidada da Etapa 02](../02-definicao-sistema/rastreabilidade/matriz-rastreabilidade.md) registra as relações adicionais entre necessidades e os vínculos com decisões, perfis, módulos e regras preliminares.

## Pesquisa de soluções relacionadas

A pesquisa documental comparativa de caráter exploratório mapeou mecanismos para NU01 a NU16. A seleção reúne o SIGUEMA Acadêmico como referência institucional, Moodle e Canvas LMS pela documentação mobile, Google Classroom pelo fluxo de turma e Microsoft Teams for Education pela colaboração em equipes.

As fontes oficiais documentam organização de materiais, tarefas e comunicação nas cinco soluções. Calendário, pesquisa, histórico, confirmação, offline e preferências por disciplina variam por plataforma e configuração. A análise relaciona esses mecanismos a Nielsen, ISO 9241-11, ISO 9241-210, WCAG 2.2 e Modelo 3C. Awareness apoia a percepção de eventos, estados e contribuições. A atividade comparativa foi atendida documentalmente. Usabilidade, acessibilidade dos fluxos, desempenho e relevância das necessidades dependem de avaliação própria. As oportunidades são candidatas para o Figma.

- [Pesquisa, IHC, Modelo 3C, mobile, acessibilidade e oportunidades](analises/solucoes-relacionadas/pesquisa-solucoes-relacionadas.md)
- [Matriz das 16 necessidades e justificativas das 80 relações](analises/solucoes-relacionadas/matriz-comparativa-necessidades.md)
- [Fontes e referências bibliográficas](analises/solucoes-relacionadas/registro-fontes-e-evidencias.md)
- [Auditoria documental](analises/solucoes-relacionadas/auditoria-pesquisa.md)

## Preparação da validação com usuários

O QV01 v1.0 prepara a PV01 e a produção de evidências sobre NU01 a NU16. O responsável selecionou um questionário único com as mesmas perguntas para alunos e professores da pós-graduação da UEMA e concedeu aprovação preliminar. A data dessa aprovação ainda não foi verificada.

A proposta exploratória combina descrição quantitativa e análise categorial de relatos em uma amostra não probabilística inicial de 25 pessoas. São 12 seções, 24 perguntas principais, 31 itens de frequência, 16 itens de importância e cinco perguntas abertas. As escalas candidatas têm cinco pontos e opção N/A. A prioridade relativa de Q19 contribui para uma futura decisão formal. A análise considera a suficiência das bases, as diferenças entre perfis e os limites de autorrelato, amostragem e medição técnica.

A revisão metodológica, a verificação institucional e ética, o pré-teste e a aplicação planejada no Google Forms estão pendentes. Coleta, análise e validação aguardam execução. As evidências serão tratadas com acesso restrito à base original e divulgação agregada. PV01, PV02 e as aprovações formais permanecem abertas.

- [QV01 v1.0](questionarios/QV01-questionario-validacao.md)
- [Metodologia e critérios candidatos](questionarios/metodologia-validacao.md) · [Rastreabilidade e lacunas](questionarios/matriz-rastreabilidade-questionario.md)
- [Revisão metodológica proposta](questionarios/revisao-metodologica-QV01.md) · [Protocolo de pré-teste, aplicação e governança](questionarios/protocolo-aplicacao-qv01.md)
- [Modelos e dicionário de dados](questionarios/modelos-e-dados-qv01.md) · [Auditoria da consolidação](questionarios/auditoria-QV01.md)

## Premissas e delimitações

- O público-alvo é formado por alunos e professores da pós-graduação da UEMA. O contexto de uso é mobile e predominantemente online.
- A consulta offline é restrita a materiais previamente baixados. O protótipo representa essa situação com dados estáticos, incluindo materiais disponíveis e indisponíveis sem conexão.
- A entrega final é um protótipo de alta fidelidade no Figma, com dados estáticos representativos, navegação interativa e simulação de funcionalidades e estados. Pesquisa, notificações, envio de trabalhos e acesso offline são simulações sem processamento real.
- Ficam fora do escopo a implementação de frontend, backend, banco de dados e APIs, a autenticação real, os uploads e downloads reais e a integração real com o SIGUEMA.
- Ficam fora do escopo o controle e a consulta de notas, presença e frequência. O histórico de trabalhos apresenta situações das entregas, sem notas ou avaliações quantitativas.
- A confirmação de entrega distingue o recebimento pelo sistema da eventual visualização pelo professor.

## Próximas ações

Revisar metodologicamente o QV01 e preparar o pré-teste conforme o [plano de validação com usuários](validacoes/plano-validacao-usuarios.md), coletar e registrar evidências e formalizar a priorização e a aprovação do DOC-01. Submeter o DOC-02 à revisão e aprovação. A especificação de requisitos depende de autorização expressa.

## Referências documentais

- [Levantamento preliminar v1.0](APP-IHC_Necessidades_do_Sistema.pdf)
- [Roteiro de IHC do projeto](../referencias/projeto_final_ihc_2026.docx)
- [Registro da revisão com o responsável](validacoes/registro-revisao-responsavel.md)
- [DOC-02 Documento de Visão do Produto](../02-definicao-sistema/documento-visao/DOC-02-visao-produto.md)

## Histórico de versões

| Versão | Data | Alterações |
|---|---|---|
| 1.0 | 08/12/2026 | [Levantamento preliminar em PDF](APP-IHC_Necessidades_do_Sistema.pdf) com NU01 a NU10 e evidências iniciais. |
| 1.1 | 09/12/2026 | Incorporação de NU11 a NU16 e registro da validação pelos usuários. Consolidação das 16 necessidades, classificação por categorias, atualização da rastreabilidade e revisão da premissa de conectividade. Preservação do papel complementar ao SIGUEMA, das exclusões de notas e frequência e da entrega limitada à prototipação. |
| 1.2 | 09/12/2026 | Consolidação da revisão de NU01 a NU10, classificação das evidências, detalhamento das necessidades, atualização da rastreabilidade, registro de questões preliminares e plano de validação. A versão qualifica a validação de NU11 a NU16 como relato do responsável, preservando o histórico da v1.1. |
| 1.3 | 10/12/2026 | Inclusão da pesquisa de cinco soluções, matriz de evidências, fundamentação complementar de IHC e oportunidades candidatas. |
| 1.4 | 10/12/2026 | Consolidação do QV01 v1.0, sua aprovação preliminar, rastreabilidade, metodologia proposta e preparação de PV01. |
