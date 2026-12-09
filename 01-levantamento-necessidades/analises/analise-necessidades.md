# Análise das necessidades de interação

O [catálogo DOC-01](../DOC-01-levantamento-necessidades.md) reúne a classificação e a matriz de rastreabilidade. As relações abaixo explicam como cada necessidade orienta o design e a avaliação do protótipo.

## Necessidades do levantamento preliminar

| Código | Fundamentação em IHC |
|---|---|
| NU01 | A arquitetura da informação agrupa materiais por disciplina, unidade que alunos e professores já usam para organizar o trabalho. A eficácia pode ser observada pela localização do material na disciplina correta. |
| NU02 | O Design Centrado no Usuário considera a tela, os toques e as condições de uso no celular. A eficiência pode ser observada pelo tempo e pelo esforço para chegar ao conteúdo. |
| NU03 | A heurística de reconhecimento em vez de memorização favorece rótulos e destinos visíveis. O usuário consegue identificar o próximo passo sem ter de lembrar o caminho percorrido. |
| NU04 | No Modelo 3C, a entrega coordena a ação de quem envia com a de quem recebe. A prevenção de erros orienta a revisão da disciplina, da atividade e do trabalho antes de confirmar a ação. |
| NU05 | A dimensão de comunicação do Modelo 3C e a comunicabilidade orientam a identificação do interlocutor e do assunto. Isso ajuda o usuário a entender a quem a mensagem se destina e em qual contexto a resposta será recebida. |
| NU06 | A coordenação no Modelo 3C depende de tornar visíveis compromissos e prazos. Exibir a atividade com data e situação ajuda o aluno a decidir o que fazer primeiro. |
| NU07 | A visibilidade do estado do sistema ajuda a distinguir informações novas das já consultadas. Identificar o assunto e a disciplina permite decidir se o aviso exige ação. |
| NU08 | A cooperação no Modelo 3C ocorre quando colegas contribuem com materiais e conhecimentos em um espaço comum. Identificar autoria e contexto favorece sociabilidade e confiança no compartilhamento. |
| NU09 | Contraste, rótulos claros e alvos de toque adequados favorecem a acessibilidade e a compreensão da interface. A ISO 9241-11 orienta observar eficácia na conclusão da tarefa, eficiência no esforço e satisfação pela percepção do usuário. |
| NU10 | A ISO 9241-11 relaciona eficiência ao tempo e ao esforço no contexto mobile. Estados simulados de espera e retorno permitem avaliar se o usuário entende o que acontece. A medição de desempenho técnico fica fora do escopo do protótipo. |

## Necessidades incorporadas na versão 1.1

| Código | Categoria | Origem | Status | Descrição e relação | Fundamentação em IHC |
|---|---|---|---|---|---|
| NU11 | Organização e notificações | Usuários | Validada | Consultar atividades e prazos por data em um calendário. Complementa NU06 com uma visão temporal dos compromissos. | A coordenação no Modelo 3C depende de prazos visíveis. A disposição por data ajuda a reconhecer compromissos e planejar ações sem memorizar datas de diferentes disciplinas. |
| NU12 | Navegação e pesquisa | Usuários | Validada | Encontrar materiais, disciplinas e documentos por palavras-chave. Complementa NU03 com acesso direto a partir de termos conhecidos. | A arquitetura da informação associa os resultados a tipo e disciplina. Isso ajuda a escolher o resultado correto, favorecendo eficácia, e reduz a quantidade de telas percorridas, favorecendo eficiência. |
| NU13 | Atividades e entregas | Usuários | Validada | Consultar trabalhos enviados e suas situações, sem notas ou avaliações quantitativas. Complementa NU04 com acompanhamento após o envio. | A visibilidade do estado do sistema e a comunicabilidade ajudam a entender o que já foi enviado e quando é preciso agir novamente. Um histórico consultável evita depender da lembrança da última confirmação. |
| NU14 | Atividades e entregas | Usuários | Validada | Obter confirmação da entrega. Complementa NU04 com retorno sobre a tentativa e distingue o recebimento pelo sistema da eventual visualização pelo professor. | O feedback identifica o trabalho, a atividade e o resultado da ação. Estados distintos previnem envios duplicados e interpretações incorretas sobre a leitura pelo professor. |
| NU15 | Conteúdo e acesso acadêmico | Usuários | Validada | Consultar sem conexão apenas materiais previamente baixados. Complementa NU02 em um contexto de conectividade limitada. | O Design Centrado no Usuário considera o uso do celular sem rede. Sinalizar os materiais disponíveis offline dá visibilidade ao estado e evita tentativas de abrir itens indisponíveis. |
| NU16 | Organização e notificações | Usuários | Validada | Ajustar as notificações às disciplinas de interesse. Complementa NU07 ao permitir configurar quais disciplinas geram avisos. | A heurística de controle e liberdade do usuário orienta opções visíveis e reversíveis. Configurar preferências permite reduzir interrupções e recuperar avisos quando o interesse mudar. |
