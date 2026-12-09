# Revisão detalhada de NU01 a NU10

Os problemas listados foram selecionados no relato do responsável. Impactos são hipóteses analíticas. Soluções, estados, indicadores, critérios e prioridades de recursos são propostas para discussão ou simulação. As referências de rastreabilidade indicam relações preliminares. [Registro da revisão](../validacoes/registro-revisao-responsavel.md) · [Matriz consolidada](../../02-definicao-sistema/rastreabilidade/matriz-rastreabilidade.md)

## NU01 — Centralização das informações e materiais acadêmicos

**Categoria:** Conteúdo e acesso.

**Beneficiários:** Alunos e professores.

### Problemas efetivamente relatados

- Os materiais estão dispersos entre WhatsApp, e-mail, SIGUEMA e outras ferramentas.
- Os materiais estão disponíveis no SIGUEMA, mas são difíceis de localizar.
- Os alunos precisam solicitar materiais diretamente aos professores ou colegas.
- Os materiais de diferentes disciplinas acabam se misturando.

### Impactos potenciais

- Aumento do tempo necessário para localizar materiais.
- Dependência de professores e colegas.
- Retrabalho na recuperação de informações.
- Dificuldade de organização acadêmica.
- Risco de utilizar materiais incorretos.

### Necessidade detalhada

Acessar informações e materiais acadêmicos de maneira centralizada, organizada e individualizada por disciplina, reduzindo a necessidade de consultar diferentes plataformas ou solicitar materiais a terceiros.

### Solução conceitual proposta

Organizar materiais e informações por oferta de disciplina, permitindo que professores publiquem conteúdos oficiais e alunos autorizados consultem e baixem materiais.

O protótipo prevê a simulação desses comportamentos.

### Fundamentação em IHC

- Eficácia, eficiência e satisfação — ISO 9241-11;
- Reconhecimento em vez de memorização;
- Consistência e padrões;
- Arquitetura da informação;
- Redução da carga cognitiva;
- Cooperação — Modelo 3C.

### Rastreabilidade preliminar

- Módulos: MOD02 e MOD03;
- Decisão: DEC15;
- Regras preliminares: RN30, RN34 e RN37;
- Necessidades complementares: NU03, NU12 e NU15.

## NU02 — Acesso por dispositivos móveis

**Categoria:** Conteúdo e acesso.

**Beneficiários:** Alunos e professores.

### Problemas efetivamente relatados

- A interface não está adequadamente adaptada às telas dos celulares.
- É necessário ampliar a tela para visualizar informações.
- Os menus são difíceis de utilizar pelo celular.
- É difícil visualizar ou baixar materiais acadêmicos.
- Algumas funcionalidades são mais fáceis de utilizar pelo computador.
- Existem dificuldades para enviar trabalhos pelo celular.

### Impactos potenciais

- Dependência de computadores.
- Redução da autonomia.
- Aumento do esforço de interação.
- Dificuldade de acesso em diferentes contextos.
- Frustração durante a utilização.

### Necessidade detalhada

Acessar conteúdos e realizar atividades acadêmicas por dispositivos móveis, utilizando uma interface adequada às características desses dispositivos, sem depender exclusivamente de computadores.

### Solução conceitual proposta

Adotar uma abordagem Mobile First, considerando:

- Organização adequada para telas menores;
- Navegação simplificada;
- Legibilidade;
- Áreas de toque adequadas;
- Visualização de materiais;
- Fluxos simplificados de envio de arquivos;
- Redução de etapas desnecessárias.

### Fundamentação em IHC

- ISO 9241-11;
- Flexibilidade e eficiência de uso;
- Design estético e minimalista;
- Acessibilidade;
- Ergonomia da interação;
- Design Centrado no Usuário.

### Rastreabilidade preliminar

- Módulos: transversal aos módulos aplicáveis à experiência mobile;
- Decisão: DEC03;
- Necessidades complementares: NU03, NU04, NU09, NU10 e NU15.

## NU03 — Navegação e localização de informações

**Categoria:** Navegação e pesquisa.

**Beneficiários:** Alunos e professores.

### Problemas efetivamente relatados

- É necessário percorrer muitos menus para localizar uma informação.
- Os nomes dos menus e das funcionalidades não são suficientemente claros.
- A organização das informações não é intuitiva.
- Não existe uma ferramenta de pesquisa adequada para localizar conteúdos.
- Informações importantes ficam escondidas em menus secundários.
- Os usuários precisam de orientação de colegas para localizar determinadas funcionalidades.

### Impactos potenciais

- Sobrecarga cognitiva.
- Aumento do tempo de localização.
- Dificuldade de aprendizagem.
- Dependência de outros usuários.
- Redução da eficiência de interação.

### Necessidade detalhada

Localizar informações, materiais e funcionalidades acadêmicas de maneira rápida, intuitiva e autônoma, por meio de uma estrutura de navegação clara, consistente e organizada.

### Solução conceitual proposta

- Menus com nomenclaturas familiares;
- Hierarquia de navegação simplificada;
- Acesso facilitado às funcionalidades frequentes;
- Organização por disciplina;
- Pesquisa por palavras-chave;
- Indicação clara da localização do usuário;
- Consistência entre telas.

### Fundamentação em IHC

- ISO 9241-11;
- Correspondência entre o sistema e o mundo real;
- Reconhecimento em vez de memorização;
- Consistência e padrões;
- Flexibilidade e eficiência de uso;
- Visibilidade do estado do sistema;
- Comunicabilidade;
- Arquitetura da informação.

### Rastreabilidade preliminar

- Módulos principais: MOD02 e MOD07;
- Decisões: DEC03 e DEC15;
- Necessidades complementares: NU01, NU02, NU09 e NU12;
- Abrangência: transversal.

## NU04 — Envio e recebimento de trabalhos acadêmicos

**Categoria:** Atividades e entregas.

**Beneficiários:** Alunos e professores.

### Problemas efetivamente relatados

- Os trabalhos são enviados por diferentes canais, como WhatsApp, e-mail e SIGUEMA.
- É difícil identificar o local correto para enviar um trabalho.
- O aluno não recebe uma confirmação clara de que o trabalho foi entregue.
- O aluno não consegue consultar facilmente os trabalhos enviados anteriormente.
- Existem dificuldades para anexar arquivos pelo celular.
- Os professores recebem trabalhos de forma dispersa e desorganizada.
- Os professores têm dificuldades para identificar quais alunos realizaram as entregas.
- É difícil substituir ou corrigir um arquivo enviado incorretamente.
- Os alunos têm dificuldades para identificar se o prazo de entrega ainda está aberto.

### Impactos potenciais

- Insegurança quanto à entrega.
- Risco de perda de prazos.
- Envio de arquivos incorretos.
- Dificuldade de acompanhamento do histórico.
- Retrabalho docente.
- Dificuldade de controle das entregas.

### Necessidade detalhada

Realizar e acompanhar a entrega de trabalhos acadêmicos de maneira centralizada, organizada, intuitiva e confiável, permitindo que alunos e professores identifiquem claramente a situação das entregas.

### Solução conceitual proposta

- Publicação de atividades por professores;
- Definição de instruções e prazos;
- Seleção e revisão de arquivos;
- Confirmação simulada de entrega;
- Consulta ao histórico;
- Acompanhamento docente;
- Identificação da situação das atividades.

### Fluxo conceitual

Professor publica atividade → define instruções e prazo → aluno consulta atividade → seleciona e revisa arquivo → confirma envio → sistema apresenta confirmação simulada → aluno consulta histórico → professor consulta entregas.

### Situações preliminares

Situação da atividade:

- Programada;
- Aberta;
- Encerrada.

Situação da entrega individual:

- Não entregue;
- Entregue;
- Prazo expirado sem entrega.

Avaliar posteriormente se o prazo expirado deve ser uma situação derivada, em vez de um estado persistente da entrega.

O registro de entrega, a visualização pelo professor, uma eventual avaliação e a conclusão da atividade representam eventos distintos.

Notas e avaliações acadêmicas permanecem fora do escopo.

### Fundamentação em IHC

- ISO 9241-11;
- Visibilidade do estado do sistema;
- Prevenção de erros;
- Controle e liberdade do usuário;
- Reconhecimento em vez de memorização;
- Comunicabilidade;
- Coordenação e cooperação — Modelo 3C.

### Rastreabilidade preliminar

- Módulos principais: MOD04 e MOD05;
- Módulos complementares: MOD06 e MOD10;
- Decisões: DEC03, DEC15 e DEC16;
- Regras: RN34, RN37, RN39 e RN41;
- Necessidades complementares: NU02, NU06, NU07, NU11, NU13 e NU14.

### Questões preliminares

As questões desta necessidade estão no [registro de propostas e pendências](propostas-preliminares.md#nu04).

## NU05 — Comunicação entre alunos e professores

**Categoria:** Comunicação e colaboração.

**Beneficiários:** Alunos e professores.

### Problemas efetivamente relatados

- A comunicação entre alunos e professores está dispersa entre WhatsApp, e-mail, SIGUEMA e outras ferramentas.
- Comunicados importantes se perdem em grupos de WhatsApp.
- Não existe um canal centralizado de comunicação por disciplina.
- Os alunos têm dificuldades para esclarecer dúvidas relacionadas aos conteúdos acadêmicos.
- Os professores precisam utilizar diferentes canais para divulgar a mesma informação.
- É difícil consultar comunicados anteriores.
- Informações acadêmicas se misturam com conversas pessoais.
- Os alunos têm dificuldades para identificar alterações nas atividades ou nos horários das aulas.
- Não existe um ambiente organizado para perguntas e respostas relacionadas às disciplinas.
- Os professores têm dificuldades para comunicar informações a todos os alunos de uma disciplina.
- Os alunos precisam utilizar números de telefone pessoais para estabelecer contato acadêmico.

### Impactos potenciais

- Perda de informações.
- Falhas de comunicação.
- Retrabalho docente.
- Exposição desnecessária de informações pessoais.
- Dificuldade de coordenação acadêmica.

### Necessidade detalhada

Estabelecer uma comunicação acadêmica centralizada, organizada, acessível e contextualizada por disciplina, permitindo que alunos e professores compartilhem informações, esclareçam dúvidas e consultem comunicados anteriores sem depender exclusivamente de ferramentas externas ou contatos pessoais.

### Solução conceitual proposta

- Comunicados acadêmicos;
- Perguntas e respostas;
- Histórico de comunicação;
- Notificações integradas;
- Comunicação contextualizada por disciplina;
- Redução da exposição de contatos pessoais.

Priorizar conceitualmente comunicados e perguntas e respostas.

Mensagens privadas estão em análise como proposta de escopo.

### Fundamentação em IHC

- ISO 9241-11;
- Visibilidade do estado do sistema;
- Consistência e padrões;
- Reconhecimento em vez de memorização;
- Comunicabilidade;
- Sociabilidade;
- Privacidade;
- Comunicação e coordenação — Modelo 3C.

### Rastreabilidade preliminar

- Módulo principal: MOD08;
- Módulos complementares: MOD09 e MOD10;
- Decisões: DEC03, DEC15 e DEC16;
- Regras: RN34, RN37 e RN42;
- Necessidades complementares: NU06, NU07, NU08, NU12 e NU16.

### Questões preliminares

As questões desta necessidade estão no [registro de propostas e pendências](propostas-preliminares.md#nu05).

## NU06 — Acompanhamento de atividades e prazos

**Categoria:** Organização e notificações.

**Beneficiários:** Alunos e professores.

### Problemas efetivamente relatados

- As atividades acadêmicas estão dispersas entre diferentes plataformas e canais de comunicação.
- Os alunos precisam consultar cada disciplina individualmente para verificar os prazos.
- Não existe uma visão consolidada das atividades pendentes de todas as disciplinas.
- Os alunos esquecem ou perdem prazos de entrega.
- É difícil identificar quais atividades já foram concluídas.
- É difícil identificar quais atividades estão atrasadas.
- Os alunos precisam utilizar agendas ou planilhas externas para organizar suas atividades.
- É difícil identificar quais atividades possuem os prazos mais próximos.
- Os professores têm dificuldades para acompanhar as atividades propostas e suas respectivas entregas.
- Não existe uma visão organizada das atividades acadêmicas em um calendário.
- Os alunos têm dificuldades para planejar suas atividades acadêmicas ao longo da semana ou do mês.

### Impactos potenciais

- Sobrecarga cognitiva.
- Perda de prazos.
- Desorganização acadêmica.
- Retrabalho.
- Dificuldade de planejamento.

### Necessidade detalhada

Acompanhar, organizar e planejar as atividades acadêmicas e seus respectivos prazos de maneira centralizada, permitindo identificar compromissos futuros, atividades pendentes, entregas realizadas e atividades atrasadas.

### Solução conceitual proposta

- Painel consolidado de atividades;
- Calendário acadêmico;
- Filtro por disciplina;
- Filtro por situação;
- Ordenação por prazo;
- Indicadores acadêmicos;
- Acompanhamento docente;
- Lembretes associados à NU07, sujeitos à aprovação.

### Fundamentação em IHC

- ISO 9241-11;
- Visibilidade do estado do sistema;
- Reconhecimento em vez de memorização;
- Prevenção de erros;
- Flexibilidade e eficiência de uso;
- Comunicabilidade;
- Coordenação — Modelo 3C.

### Rastreabilidade preliminar

- Módulos principais: MOD04 e MOD06;
- Módulos complementares: MOD05 e MOD10;
- Decisões: DEC03, DEC15 e DEC16;
- Regras: RN34, RN37, RN39 e RN41;
- Necessidades complementares: NU04, NU07, NU11, NU13, NU14 e NU16.

### Questões preliminares

As questões desta necessidade estão no [registro de propostas e pendências](propostas-preliminares.md#nu06).

Não registrar dificuldade de percepção de alterações nos prazos como problema diretamente confirmado nesta necessidade, pois esse item não foi selecionado na revisão.

## NU07 — Notificações acadêmicas

**Categoria:** Organização e notificações.

**Beneficiários:** Alunos e professores, considerando que os problemas relatados se concentram principalmente na perspectiva discente.

### Problemas efetivamente relatados

- Os alunos precisam acessar frequentemente as plataformas acadêmicas para verificar se existem novas informações.
- Os alunos não são avisados adequadamente quando novos materiais são disponibilizados.
- Os alunos não recebem avisos adequados sobre novas atividades acadêmicas.
- Comunicados importantes passam despercebidos.
- Os usuários recebem notificações excessivas em grupos de WhatsApp.
- Informações importantes se perdem entre notificações irrelevantes.
- Não existe uma central de notificações acadêmicas.
- É difícil identificar quais notificações já foram lidas.

### Impactos potenciais

- Sobrecarga informacional.
- Perda de informações relevantes.
- Consultas manuais frequentes.
- Interrupções desnecessárias.
- Redução da autonomia.

### Necessidade detalhada

Receber e consultar notificações acadêmicas relevantes, de maneira centralizada e organizada, permitindo identificar novas informações e distinguir notificações lidas das não lidas, sem depender de consultas frequentes a diferentes plataformas.

### Solução conceitual proposta

- Central de notificações;
- Indicador de notificações não lidas;
- Controle de leitura;
- Marcação de todas como lidas;
- Filtro por disciplina;
- Filtro por categoria;
- Ordenação cronológica;
- Acesso ao conteúdo relacionado;
- Preferências associadas à NU16.

### Eventos candidatos a notificações

| ID provisório | Evento | Destinatário |
|---|---|---|
| NT01 | Novo material acadêmico | Aluno |
| NT02 | Nova atividade acadêmica | Aluno |
| NT03 | Novo comunicado | Aluno |
| NT04 | Atualização de material | Aluno |
| NT05 | Atualização de atividade | Aluno |
| NT06 | Decisão sobre acesso à disciplina | Aluno |
| NT07 | Decisão sobre cadastro | Aluno ou professor |
| NT08 | Nova resposta a uma dúvida | Participante interessado |
| NT09 | Confirmação de entrega | Aluno |

NT01, NT02 e NT03 possuem relação direta com os problemas relatados nesta revisão.

Os demais eventos são propostas derivadas de outras necessidades e decisões do projeto.

### Fundamentação em IHC

- ISO 9241-11;
- Visibilidade do estado do sistema;
- Design estético e minimalista;
- Controle e liberdade do usuário;
- Reconhecimento em vez de memorização;
- Carga cognitiva;
- Comunicabilidade;
- Percepção do grupo — Awareness;
- Comunicação e coordenação — Modelo 3C.

### Rastreabilidade preliminar

- Módulo principal: MOD10;
- Módulos complementares: MOD03, MOD04 e MOD08;
- Decisões: DEC03, DEC10, DEC15 e DEC16;
- Regras: RN07, RN17, RN34 e RN37;
- Necessidades complementares: NU01, NU04, NU05, NU06, NU11 e NU16;
- Abrangência: transversal.

### Questões preliminares

As questões desta necessidade estão no [registro de propostas e pendências](propostas-preliminares.md#nu07).

Não confundir notificação lida com conteúdo compreendido pelo usuário.

Não estabelecer serviços reais de notificações no escopo do projeto.

## NU08 — Colaboração e compartilhamento de conhecimentos

**Categoria:** Comunicação e colaboração.

**Beneficiários:** Alunos.

### Problemas efetivamente relatados

- Os alunos dependem de grupos de WhatsApp para compartilhar conhecimentos e materiais acadêmicos.
- Não existe um ambiente organizado para colaboração entre alunos por disciplina.
- Materiais complementares compartilhados pelos alunos se perdem nas conversas.
- É difícil consultar discussões acadêmicas anteriores.
- Os alunos têm dificuldades para compartilhar artigos científicos, referências e materiais complementares.
- Não existe um espaço específico para discussões sobre os conteúdos das disciplinas.
- Os alunos têm dificuldades para esclarecer dúvidas com outros colegas.
- É difícil identificar se uma dúvida acadêmica já foi discutida anteriormente.
- Os alunos precisam utilizar ferramentas externas para organizar trabalhos em grupo.
- Não existe um ambiente organizado para compartilhar experiências e conhecimentos entre alunos.
- As contribuições acadêmicas dos alunos ficam dispersas e são difíceis de recuperar posteriormente.

### Impactos potenciais

- Perda da memória coletiva.
- Repetição de perguntas e discussões.
- Fragmentação do conhecimento.
- Dificuldade de aprendizagem colaborativa.
- Retrabalho.
- Dificuldade de organização coletiva.

### Necessidade detalhada

Colaborar com outros alunos em um ambiente acadêmico organizado por disciplina, permitindo compartilhar conhecimentos, experiências, referências científicas e materiais complementares, esclarecer dúvidas e recuperar contribuições anteriores.

### Solução conceitual proposta

- Fórum por disciplina;
- Perguntas e respostas;
- Compartilhamento de referências;
- Materiais complementares;
- Histórico de discussões;
- Pesquisa de contribuições;
- Grupos de estudo;
- Comentários e respostas;
- Reações às contribuições.

### Separação de conteúdos

A interface distingue as seguintes fontes de conteúdo.

**Materiais oficiais:** publicados pelos professores.

**Materiais colaborativos:** contribuições acadêmicas dos alunos.

As contribuições dos estudantes são identificadas como materiais colaborativos.

### Modelo 3C

- Comunicação: discussões, perguntas e respostas;
- Coordenação: organização de grupos e atividades coletivas;
- Cooperação: compartilhamento e construção coletiva de conhecimentos;
- Awareness: percepção das contribuições dos demais participantes.

### Fundamentação em IHC

- ISO 9241-11;
- Reconhecimento em vez de memorização;
- Consistência e padrões;
- Visibilidade do estado do sistema;
- Sociabilidade;
- Comunicabilidade;
- Memória coletiva;
- Aprendizagem colaborativa;
- Modelo 3C.

### Rastreabilidade preliminar

- Módulo principal: MOD09;
- Módulos complementares: MOD02, MOD03, MOD07, MOD08 e MOD10;
- Decisões: DEC03, DEC15 e DEC16;
- Regras: RN34, RN37 e RN42;
- Necessidades complementares: NU01, NU03, NU05, NU07 e NU12.

### Questões preliminares

As questões desta necessidade estão no [registro de propostas e pendências](propostas-preliminares.md#nu08).

### Priorização preliminar de recursos

Alta:

- Fórum;
- Perguntas e respostas;
- Compartilhamento de referências;
- Histórico;
- Pesquisa;
- Comentários.

Média:

- Moderação;
- Grupos de estudo.

Baixa:

- Reações às publicações.

Fora do escopo inicial proposto:

- Chat em tempo real;
- Edição colaborativa de documentos.

Essas classificações são recomendações, não decisões formalmente aprovadas.

## NU09 — Qualidade, usabilidade e acessibilidade da interação

**Categoria:** Qualidade da interação.

**Beneficiários:** Alunos, professores e administradores.

**Abrangência:** Transversal.

### Problemas efetivamente relatados

- As interfaces atuais são pouco intuitivas.
- Existe dificuldade para aprender a utilizar determinadas funcionalidades.
- Os ícones e botões nem sempre representam claramente suas funções.
- Existe inconsistência visual entre diferentes telas.
- As interfaces apresentam excesso de informações e elementos visuais.
- As mensagens de erro são pouco claras.
- O sistema não fornece feedback adequado após a realização de determinadas ações.
- Os textos apresentam problemas de legibilidade.
- Existem problemas de contraste entre textos e elementos visuais.
- Os botões e áreas de interação são pequenos ou difíceis de selecionar.
- É difícil corrigir ou desfazer ações realizadas incorretamente.
- As ferramentas apresentam limitações de acessibilidade para pessoas com deficiência.
- Os usuários precisam realizar etapas desnecessárias para concluir tarefas simples.
- As interfaces não apresentam informações claras sobre o estado das operações.
- As ferramentas atuais provocam frustração durante a realização de atividades acadêmicas.

### Impactos potenciais

- Sobrecarga cognitiva.
- Aumento do tempo de realização de tarefas.
- Aumento da ocorrência de erros.
- Dificuldade de aprendizagem.
- Barreiras de acessibilidade.
- Redução da autonomia.
- Insatisfação e possível abandono.

### Necessidade detalhada

Interagir com um ambiente acadêmico intuitivo, consistente, acessível e eficiente, que permita realizar tarefas com autonomia, segurança, baixo esforço cognitivo e informações claras sobre as ações executadas.

### Solução conceitual proposta

Adotar Design Centrado no Usuário, considerando:

- Intuitividade;
- Consistência visual;
- Acessibilidade;
- Feedback;
- Prevenção de erros;
- Recuperação de erros;
- Eficiência;
- Legibilidade;
- Hierarquia visual;
- Comunicabilidade.

### Heurísticas de Nielsen

Relacionar a NU09 às dez heurísticas:

1. Visibilidade do estado do sistema;
2. Correspondência entre o sistema e o mundo real;
3. Controle e liberdade do usuário;
4. Consistência e padrões;
5. Prevenção de erros;
6. Reconhecimento em vez de memorização;
7. Flexibilidade e eficiência de uso;
8. Design estético e minimalista;
9. Reconhecimento, diagnóstico e recuperação de erros;
10. Ajuda e documentação.

A décima heurística é uma recomendação complementar de design, não um problema especificamente confirmado pelo responsável.

### ISO 9241-11

Considerar:

- Eficácia;
- Eficiência;
- Satisfação;
- Contexto de uso;
- Características dos usuários;
- Objetivos e tarefas.

### Diretrizes preliminares de acessibilidade

Utilizar WCAG 2.2, nível AA, como referência para os aspectos aplicáveis ao design.

| Elemento | Critério candidato |
|---|---|
| Contraste de texto comum | Mínimo de 4,5:1 |
| Contraste de texto grande | Mínimo de 3:1 |
| Contraste de componentes relevantes | Mínimo de 3:1, quando aplicável |
| Áreas de toque | Preferencialmente 48 × 48 dp |
| Tipografia | Legibilidade e hierarquia |
| Cores | Não transmitir informações exclusivamente por cores |
| Ícones | Identificação textual quando necessário |
| Formulários | Rótulos e mensagens contextualizadas |
| Navegação | Estrutura consistente e previsível |
| Tecnologias assistivas | Previsão de nomes acessíveis, ordem de leitura e foco |

A referência de 48 dp é uma recomendação candidata de design mobile. Os critérios da WCAG 2.2 usam unidades e condições próprias.

No Figma, a revisão pode observar os critérios visuais aplicáveis. Semântica, foco e tecnologias assistivas dependem da implementação.

### Indicadores candidatos de avaliação

| Indicador | Meta preliminar |
|---|---|
| Taxa de conclusão de tarefas | ≥ 90% |
| Taxa de sucesso sem auxílio | ≥ 85% |
| Taxa de erros críticos | ≤ 5% |
| System Usability Scale — SUS | ≥ 80 pontos |
| Tempo de execução | Definir por tarefa |
| Contraste | WCAG 2.2 AA nos critérios aplicáveis |
| Problemas críticos | Nenhum identificado na avaliação final |
| Consistência | Conformidade com o Design System |

Essas metas não são exigências da ISO 9241-11 e ainda não foram aprovadas.

Definir posteriormente metodologia, denominadores, critérios de sucesso, tarefas, amostra e procedimentos de avaliação.

### Rastreabilidade preliminar

- Módulos: MOD01 a MOD13;
- Decisões: DEC03 e DEC14;
- Regras: RN26 e RN44, sujeitas à reclassificação;
- Necessidades complementares: NU02, NU03, NU10 e NU12;
- Classificação futura: requisitos não funcionais e diretrizes de interação.

### Questões preliminares

As questões desta necessidade estão no [registro de propostas e pendências](propostas-preliminares.md#nu09).

## NU10 — Desempenho adequado em dispositivos móveis

**Categoria:** Qualidade da interação.

**Beneficiários:** Alunos, professores e administradores.

**Abrangência:** Transversal.

### Problemas efetivamente relatados

- As plataformas acadêmicas apresentam lentidão quando acessadas pelo celular.
- Existe demora para realizar a autenticação.
- As páginas demoram para carregar.
- Existe demora para realizar o download de arquivos.
- Existe demora para carregar materiais acadêmicos.
- Existe demora para enviar trabalhos acadêmicos.
- As plataformas apresentam desempenho inadequado em celulares com menor capacidade de processamento.
- As ferramentas apresentam dificuldades de utilização em conexões de internet mais lentas.
- O carregamento excessivo de informações prejudica a navegação.
- As operações precisam ser repetidas devido a falhas de conexão.
- As plataformas apresentam instabilidade durante períodos de maior utilização.
- As ferramentas consomem uma quantidade excessiva de dados móveis.

### Impactos potenciais

- Aumento do tempo de execução das tarefas.
- Interrupção de atividades.
- Perda de progresso.
- Risco de perda de prazos.
- Consumo excessivo de dados.
- Barreiras para usuários com dispositivos menos potentes.
- Dependência de computadores ou conexões melhores.
- Redução da satisfação.

### Necessidade detalhada

Utilizar o ambiente acadêmico com desempenho adequado, fluidez e estabilidade em dispositivos móveis com diferentes capacidades de processamento e condições de conectividade, reduzindo o tempo de espera, o consumo de dados e a necessidade de repetir operações.

### Solução conceitual proposta

- Carregamento progressivo;
- Paginação de conteúdos;
- Otimização de imagens;
- Feedback de processamento;
- Indicadores de progresso;
- Recuperação de falhas;
- Preservação do contexto;
- Acesso offline limitado;
- Interfaces leves;
- Compatibilidade com diferentes dispositivos móveis.

### Estados candidatos à simulação no Figma

- Carregamento de informações;
- Processamento de operações;
- Envio de arquivos;
- Progresso de transferência;
- Conexão indisponível;
- Falha durante o envio;
- Nova tentativa;
- Operação concluída.

### Indicadores técnicos candidatos

| Indicador | Meta preliminar |
|---|---|
| Feedback visual após interação | Até 100 ms, quando aplicável |
| Autenticação | Até 3 segundos |
| Carregamento de telas principais | Até 3 segundos |
| Consulta de informações | Até 2 segundos |
| Upload e download | Progresso visível |
| Falha de conexão | Mensagem contextualizada e nova tentativa |
| Consumo de dados | Redução de transferências desnecessárias |
| Compatibilidade | Definir dispositivos de referência |

As metas temporais dependem de condições de teste ainda não definidas.

Esses valores são candidatos à avaliação técnica futura.

### Limitações do protótipo

O Figma não permitirá comprovar:

- Latência real;
- Desempenho do backend;
- Capacidade de usuários simultâneos;
- Consumo efetivo de dados;
- Estabilidade de infraestrutura;
- Velocidade real de transferência;
- Compatibilidade técnica integral;
- Disponibilidade operacional.

O protótipo poderá avaliar:

- Percepção de desempenho;
- Compreensão dos estados da interface;
- Clareza dos indicadores de progresso;
- Recuperação de falhas simuladas;
- Continuidade da interação.

### Fundamentação em IHC

- ISO 9241-11;
- Visibilidade do estado do sistema;
- Controle e liberdade do usuário;
- Prevenção de erros;
- Recuperação de erros;
- Design estético e minimalista;
- Comunicabilidade;
- Inclusão digital.

### Rastreabilidade preliminar

- Módulos: MOD01 a MOD13;
- Módulo complementar específico: MOD11;
- Decisões: DEC03, DEC10, DEC11 e DEC14;
- Necessidades complementares: NU01, NU02, NU04, NU09 e NU15;
- Classificação futura: requisitos não funcionais de desempenho, confiabilidade e eficiência de recursos.

### Questões preliminares

As questões desta necessidade estão no [registro de propostas e pendências](propostas-preliminares.md#nu10).
