# DOC-01 Levantamento de Necessidades

**Versão 1.1 · 09/12/2026 · Etapa 01 em andamento**

O APP-IHC é um projeto acadêmico de Interação Humano-Computador do PECS/UEMA. O ambiente mobile colaborativo apoia alunos e professores no acesso, na organização e no compartilhamento de materiais acadêmicos, no acompanhamento de atividades e na comunicação. Sua função é complementar ao SIGUEMA.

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

NU01 a NU10 estão pendentes de confirmação. NU11 a NU16 foram propostas e validadas pelos usuários. A priorização de todas as necessidades aguarda aprovação formal. Consulte o [registro de origem e validação](validacoes/registro-validacao.md).

## Matriz de rastreabilidade

| Principal | Complementar | Relação |
|---|---|---|
| NU02 | NU15 | O acesso mobile geral inclui a consulta em uma condição específica de conectividade, restrita aos materiais já baixados. |
| NU03 | NU12 | A navegação organiza os caminhos entre conteúdos e a pesquisa oferece acesso direto por palavras-chave. |
| NU04 | NU13 | O fluxo de entrega trata da ação de enviar e receber, enquanto o histórico permite consultar entregas anteriores e suas situações. |
| NU04 | NU14 | A confirmação informa o resultado de uma tentativa de entrega. O recebimento pelo sistema e a eventual visualização pelo professor são eventos distintos. |
| NU06 | NU11 | O calendário complementa o acompanhamento com uma visão das atividades e dos prazos por data. |
| NU07 | NU16 | O usuário pode ajustar as notificações às disciplinas de interesse. |

A [análise de necessidades](analises/analise-necessidades.md) relaciona cada item a fundamentos de IHC e detalha as seis necessidades incorporadas.

## Premissas e delimitações

- O público-alvo é formado por alunos e professores da UEMA. O contexto de uso é mobile e predominantemente online.
- A consulta offline é restrita a materiais previamente baixados. O protótipo representa essa situação com dados estáticos, incluindo materiais disponíveis e indisponíveis sem conexão.
- A entrega final é um protótipo de alta fidelidade no Figma, com dados estáticos representativos, navegação interativa e simulação de funcionalidades e estados. Pesquisa, notificações, envio de trabalhos e acesso offline são simulações sem processamento real.
- Ficam fora do escopo a implementação de frontend, backend, banco de dados e APIs, a autenticação real, os uploads e downloads reais e a integração real com o SIGUEMA.
- Ficam fora do escopo o controle e a consulta de notas, presença e frequência. O histórico de trabalhos apresenta situações das entregas, sem notas ou avaliações quantitativas.
- A confirmação de entrega distingue o recebimento pelo sistema da eventual visualização pelo professor.

## Histórico de versões

| Versão | Data | Alterações |
|---|---|---|
| 1.0 | 08/12/2026 | [Levantamento preliminar em PDF](APP-IHC_Necessidades_do_Sistema.pdf) com NU01 a NU10 e evidências iniciais. |
| 1.1 | 09/12/2026 | Incorporação de NU11 a NU16 e registro da validação pelos usuários. Consolidação das 16 necessidades, classificação por categorias, atualização da rastreabilidade e revisão da premissa de conectividade. Preservação do papel complementar ao SIGUEMA, das exclusões de notas e frequência e da entrega limitada à prototipação. |
