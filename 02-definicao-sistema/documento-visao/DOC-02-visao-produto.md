# DOC-02 Documento de Visão do Produto

**Projeto APP-IHC · Versão 1.2 · 10/12/2026**
**Etapa 02: documentação consolidada — aguardando aprovação formal.**

## Contexto, problema e justificativa

O APP-IHC é um projeto da disciplina de Interação Humano-Computador do PECS/UEMA. O levantamento preliminar registra dificuldades para localizar materiais e orientações pelo celular, navegar entre conteúdos e acompanhar atividades e prazos. A definição do produto também contempla a organização e o compartilhamento de informações e o acompanhamento de entregas. A proposta aplica Design Centrado no Usuário para orientar uma experiência acessível e compreensível, com espaços de comunicação e colaboração. [Levantamento de necessidades](../../01-levantamento-necessidades/DOC-01-levantamento-necessidades.md)

## Definição do sistema e objetivo geral

Projetar e prototipar em alta fidelidade um aplicativo mobile colaborativo para alunos e professores da pós-graduação lato sensu e stricto sensu da UEMA. O APP-IHC centraliza materiais por oferta, apoia atividades, prazos e entregas e facilita a comunicação e a colaboração acadêmicas. Seu papel é complementar ao SIGUEMA.

A pesquisa comparativa documenta a Turma Virtual como referência institucional e identifica padrões de contexto de turma, painel de prazos, retorno de entrega, acesso mobile e colaboração. Essas evidências fundamentam oportunidades candidatas para o protótipo das ofertas da pós-graduação da UEMA e seu papel complementar ao SIGUEMA. A adequação ao contexto exige avaliação com usuários. [Pesquisa comparativa](../../01-levantamento-necessidades/analises/solucoes-relacionadas/pesquisa-solucoes-relacionadas.md) · [Rastreabilidade das propostas](../../01-levantamento-necessidades/analises/solucoes-relacionadas/pesquisa-solucoes-relacionadas.md#rastreabilidade-das-propostas)

## Objetivos específicos

1. Identificar e analisar as necessidades de alunos, professores e demais perfis envolvidos.
2. Especificar requisitos funcionais e não funcionais na etapa autorizada.
3. Definir a arquitetura conceitual e organizar a informação e a navegação.
4. Projetar interfaces intuitivas, acessíveis e consistentes que apoiem comunicação e colaboração.
5. Elaborar protótipos de baixa e alta fidelidade, com conteúdo estático e navegação interativa na entrega em Figma.
6. Avaliar a qualidade da interação e refinar a proposta durante a prototipação.

## Público-alvo e perfis

A abrangência pretendida inclui alunos de especializações, mestrados acadêmicos e profissionais e doutorados acadêmicos e profissionais, além dos professores vinculados e dos administradores do aplicativo. A representatividade dessas modalidades nas pesquisas permanece pendente.

O aluno consulta conteúdos, solicita ingresso e acompanha atividades e entregas. O professor organiza conteúdos e atividades de suas ofertas, acompanha entregas e analisa solicitações. O administrador autorizado gerencia contas, estrutura acadêmica, vínculos e permissões. [Perfis e responsabilidades preliminares](../perfis/perfis-usuarios.md)

## Organização acadêmica e fluxos

As ofertas são organizadas por curso ou programa e período letivo. A disciplina é o componente curricular. A oferta é uma ocorrência específica da disciplina e reúne seus próprios participantes, materiais, atividades e entregas. [Organização acadêmica e módulos](../escopo/escopo-produto.md)

- Alunos e professores podem solicitar cadastro. A aprovação cabe a um administrador autorizado. [Fluxo de cadastro](../fluxos/fluxo-cadastro.md)
- Todos os perfis usam e-mail e senha na autenticação simulada. O acesso acadêmico depende do vínculo com a oferta. [Fluxo de autenticação](../fluxos/fluxo-autenticacao.md)
- O aluno solicita ingresso em uma oferta. Uma aprovação do professor responsável ou de um administrador autorizado efetiva o vínculo no aplicativo. [Fluxo de ingresso](../fluxos/fluxo-ingresso-disciplina.md)
- Ofertas encerradas preservam materiais e histórico para consulta pelos alunos vinculados. Novas entregas e publicações ficam indisponíveis. [Ciclo de vida e matriz de funcionalidades](../fluxos/ciclo-vida-oferta.md)

## Escopo, premissas e restrições

O produto prevê 13 módulos conceituais para acesso, gestão acadêmica e colaboração. O uso é predominantemente online, com consulta offline restrita a materiais previamente baixados. Notas, frequência e matrícula acadêmica oficial ficam fora do produto. [Escopo do produto](../escopo/escopo-produto.md)

A entrega acadêmica é um protótipo de alta fidelidade no Figma com dados estáticos representativos, navegação interativa e funcionalidades simuladas. A implementação, a integração real com o SIGUEMA e a publicação nas lojas ficam fora do projeto. [Escopo do projeto](../escopo/escopo-projeto.md)

## Fundamentação em IHC

O Design Centrado no Usuário orienta a compreensão dos perfis e contextos de uso, a participação dos usuários nas validações e a revisão iterativa do protótipo. A ISO 9241-11 orienta observar eficácia pela conclusão de tarefas, eficiência pelo tempo e esforço e satisfação pelo relato dos participantes, registrando perfil, dispositivo e situação de uso.

| Heurística de Nielsen | Aplicação prevista |
|---|---|
| Visibilidade do estado do sistema | Exibir a situação do cadastro, do ingresso e de cada tentativa de entrega. |
| Correspondência entre o sistema e o mundo real | Usar termos acadêmicos conhecidos e representar as ofertas no período letivo correspondente. |
| Controle e liberdade do usuário | Permitir voltar, encerrar a sessão e ajustar preferências. O cancelamento de solicitações segue em validação. |
| Consistência e padrões | Reutilizar rótulos e padrões de interação para ações equivalentes. |
| Prevenção de erros | Permitir conferir a oferta e a atividade antes de solicitar ingresso ou enviar um trabalho. |
| Reconhecimento em vez de memorização | Manter disciplina, período e situação visíveis nos pontos de decisão. |
| Flexibilidade e eficiência de uso | Oferecer pesquisa direta e navegação pelas ofertas para chegar ao conteúdo. |
| Design estético e minimalista | Destacar as ações relevantes ao perfil e ao estado atual da oferta. |
| Reconhecimento, diagnóstico e recuperação de erros | Informar a falha em linguagem clara e orientar a próxima ação possível. |
| Ajuda e documentação | Disponibilizar orientações contextuais para cadastro, aprovação e entrega. |

No Modelo 3C, comunicados, avisos e discussões apoiam **comunicação**. Calendário, prazos e solicitações apoiam **coordenação**. O compartilhamento de materiais e conhecimentos apoia **cooperação**. A sociabilidade é favorecida por espaços por oferta, autoria identificável e oportunidades de participação entre alunos e professores.

A acessibilidade orienta legibilidade, contraste, hierarquia, rótulos claros, áreas de toque e feedback perceptível, inclusive por texto quando houver cor. A comunicabilidade orienta mensagens que indicam quais ações estão disponíveis, o estado da solicitação e o resultado de cada operação. [Roteiro de IHC do projeto](../../referencias/projeto_final_ihc_2026.docx) · [Análise de IHC por necessidade](../../01-levantamento-necessidades/analises/analise-necessidades.md)

## Resultados esperados

Espera-se facilitar o acesso aos materiais, reduzir o esforço de busca e a incerteza nas entregas, melhorar a organização dos prazos e incentivar comunicação e colaboração. A preservação do acervo e a clareza dos estados devem ser avaliadas nos fluxos do protótipo. A avaliação pode medir a interação com esse protótipo. O desempenho técnico de uma aplicação real exigiria uma implementação.

## Decisões, regras e validação

O [DOC-01 v1.4](../../01-levantamento-necessidades/DOC-01-levantamento-necessidades.md) preserva o catálogo e registra a revisão de NU01 a NU10 com o responsável. Para NU11 a NU16, a validação pelos usuários foi relatada pelo responsável, com evidências empíricas indisponíveis para conferência. As [propostas e questões preliminares da revisão](../../01-levantamento-necessidades/analises/propostas-preliminares.md) complementam a rastreabilidade e aguardam decisão. As diretrizes consolidadas e o escopo de prototipação permanecem vigentes.

- [Registro das 16 decisões e respectivas origens](../decisoes/registro-decisoes.md)
- [Catálogo das 46 regras preliminares e sobreposições](../regras-negocio/regras-preliminares.md)
- [Matriz de rastreabilidade das 16 necessidades](../rastreabilidade/matriz-rastreabilidade.md)
- [Registro de validação](../validacoes/registro-validacao.md) e [pendências](../validacoes/pendencias.md)

O [QV01 v1.0](../../01-levantamento-necessidades/questionarios/QV01-questionario-validacao.md) está aprovado preliminarmente como instrumento único para alunos e professores. A revisão metodológica, a aplicação, a produção de evidências e a priorização formal permanecem pendentes. [Acompanhamento de PV01 e PV02](../validacoes/pendencias.md)

A Etapa 03 aguarda autorização expressa do responsável.

## Histórico de versões

| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 09/12/2026 | Visão inicial consolidada com decisões, perfis, organização acadêmica, fluxos, escopos, regras preliminares, fundamentação em IHC, rastreabilidade e pendências. |
| 1.1 | 10/12/2026 | Inclusão da pesquisa comparativa, do posicionamento acadêmico e dos vínculos com oportunidades candidatas. |
| 1.2 | 10/12/2026 | Atualização da referência ao DOC-01 e registro da preparação da validação pelo QV01. |
