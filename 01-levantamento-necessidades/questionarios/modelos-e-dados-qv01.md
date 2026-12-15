# Modelos de registro e dicionário do QV01

Modelos de trabalho para a equipe. As tabelas aguardam dados da aplicação. Consultar o [protocolo](protocolo-aplicacao-qv01.md) para os modelos de pré-teste e configuração do formulário.

## Registro de aplicação

| Campo | Informação |
|---|---|
| Instrumento | QV01 |
| Versão aplicada | Pendente |
| Data inicial | Pendente |
| Data final | Pendente |
| Público-alvo | Alunos e professores da pós-graduação |
| Meta de participantes | 25 — proposta |
| Participantes convidados | Não registrado |
| Respostas recebidas | Não coletadas |
| Respostas elegíveis | Não coletadas |
| Respostas válidas | Não coletadas |
| Respostas excluídas | Não coletadas |
| Canais de divulgação | Pendente |
| Ocorrências | Pendente |
| Status | Não iniciado |

Não preencher campos com dados fictícios.

Não utilizar zero como substituto de informação ainda não coletada.

## Controle das evidências

| ID | Tipo de evidência | Instrumento | Versão | Origem | Data | Local de armazenamento | Status |
|---|---|---|---|---|---|---|---|

Tipos previstos:

- Questionário;
- Registro de aprovação;
- Registro de pré-teste;
- Registro de aplicação;
- Dados anonimizados;
- Resultados agregados;
- Relatos qualitativos;
- Relatório de análise;
- Registro de validação.

Diferenciar evidência planejada de evidência efetivamente produzida.

Não registrar documentos vazios como comprovação de coleta.

Documentos disponíveis para verificação: [questionário v1.0](QV01-questionario-validacao.md) e [registro da aprovação preliminar](../validacoes/registro-validacao.md#preparação-do-qv01-e-aprovação-preliminar). Para os demais tipos, registrar a evidência somente após sua produção e indicar custódia e nível de acesso. Datas ausentes ficam como não verificadas.

## Dicionário de dados

Criar um dicionário de dados para a futura análise.

| Campo | Tipo | Origem | Valores permitidos | Tratamento |
|---|---|---|---|---|
| participante_id | Texto | Identificador atribuído | P001, P002 etc. | Sem identificação pessoal direta |
| consentimento | Categoria | Q01 | Sim, Não | Critério de inclusão |
| perfil | Categoria | Q02 | Alternativas do questionário | Análise por perfil |
| experiencia | Categoria ordinal | Q03 | Alternativas do questionário | Descritivo |
| frequencia_uso | Categoria ordinal | Q04 | Alternativas do questionário | Descritivo |
| familiaridade_digital | Categoria ordinal | Q05 | Alternativas do questionário | Descritivo |
| ferramentas | Multivalorado | Q06 | Alternativas do questionário | Frequências |
| dispositivo | Categoria | Q07 | Alternativas do questionário | Descritivo |
| sistema_operacional | Categoria | Q08 | Alternativas do questionário | Descritivo |
| conexao | Categoria | Q09 | Alternativas do questionário | Descritivo |
| qualidade_conexao | Categoria ordinal | Q10 | Alternativas do questionário | Descritivo |
| satisfacao | Categoria ordinal | Q11 | Alternativas do questionário | Descritivo |
| prioridades | Multivalorado | Q19 | NU01 a NU16 | Até cinco escolhas |
| versao_qv01 | Texto | Controle de aplicação | Versão efetivamente aplicada | Compatibilidade e trilha de revisão |
| fase | Categoria | Controle de aplicação | Pré-teste, definitiva | Segregar bases |
| elegibilidade | Categoria | Triagem | Elegível, inelegível, pendente | Registrar justificativa |

| Campo | Tipo | Origem | Valores permitidos | Interpretação |
|---|---|---|---|---|
| q12_1 | Ordinal | Q12.1 · NU01 | 1–5, N/A | Materiais acadêmicos dispersos entre diferentes plataformas ou canais. |
| q12_2 | Ordinal | Q12.2 · NU01 | 1–5, N/A | Dificuldade para localizar os materiais de uma disciplina. |
| q12_3 | Ordinal | Q12.3 · NU02 | 1–5, N/A | Dificuldade para realizar atividades acadêmicas pelo celular. |
| q12_4 | Ordinal | Q12.4 · NU02 | 1–5, N/A | Necessidade de utilizar um computador para concluir atividades que gostaria de realizar pelo celular. |
| q12_5 | Ordinal | Q12.5 · NU15 | 1–5, N/A | Impossibilidade de consultar materiais acadêmicos quando está sem conexão com a internet. |
| q13_1 | Ordinal | Q13.1 · NU03 | 1–5, N/A | Necessidade de percorrer muitos menus para localizar informações. |
| q13_2 | Ordinal | Q13.2 · NU03 | 1–5, N/A | Dificuldade para compreender a organização dos menus e funcionalidades. |
| q13_3 | Ordinal | Q13.3 · NU12 | 1–5, N/A | Dificuldade para localizar conteúdos acadêmicos utilizando palavras-chave. |
| q14_1 | Ordinal | Q14.1 · NU04 | 1–5, N/A | Dificuldade para enviar ou receber trabalhos acadêmicos de maneira organizada. |
| q14_2 | Ordinal | Q14.2 · NU04 | 1–5, N/A | Dificuldade para anexar, localizar ou corrigir arquivos relacionados às entregas. |
| q14_3 | Ordinal | Q14.3 · NU13 | 1–5, N/A | Dificuldade para consultar o histórico e a situação das entregas acadêmicas. |
| q14_4 | Ordinal | Q14.4 · NU14 | 1–5, N/A | Incerteza sobre a conclusão bem-sucedida de uma entrega acadêmica. |
| q15_1 | Ordinal | Q15.1 · NU05 | 1–5, N/A | Informações acadêmicas importantes dispersas entre diferentes canais de comunicação. |
| q15_2 | Ordinal | Q15.2 · NU05 | 1–5, N/A | Dificuldade para esclarecer dúvidas relacionadas às disciplinas. |
| q15_3 | Ordinal | Q15.3 · NU08 | 1–5, N/A | Dificuldade para compartilhar conhecimentos e materiais entre alunos. |
| q15_4 | Ordinal | Q15.4 · NU08 | 1–5, N/A | Dificuldade para recuperar discussões ou contribuições acadêmicas anteriores. |
| q16_1 | Ordinal | Q16.1 · NU06 | 1–5, N/A | Dificuldade para acompanhar atividades acadêmicas pendentes e seus prazos. |
| q16_2 | Ordinal | Q16.2 · NU06 | 1–5, N/A | Necessidade de consultar diferentes ferramentas para organizar compromissos acadêmicos. |
| q16_3 | Ordinal | Q16.3 · NU07 | 1–5, N/A | Dificuldade para perceber a disponibilização de novos materiais, atividades ou comunicados. |
| q16_4 | Ordinal | Q16.4 · NU07 | 1–5, N/A | Informações importantes que passam despercebidas entre muitas notificações. |
| q16_5 | Ordinal | Q16.5 · NU11 | 1–5, N/A | Dificuldade para visualizar atividades e prazos em um calendário acadêmico. |
| q16_6 | Ordinal | Q16.6 · NU16 | 1–5, N/A | Dificuldade para controlar quais disciplinas geram notificações. |
| q17_1 | Ordinal | Q17.1 · NU09 | 1–5, N/A | Dificuldade para compreender ou aprender a utilizar funcionalidades. |
| q17_2 | Ordinal | Q17.2 · NU09 | 1–5, N/A | Dificuldade para ler textos ou selecionar elementos de interação. |
| q17_3 | Ordinal | Q17.3 · NU09 | 1–5, N/A | Dificuldade para compreender mensagens de erro ou o resultado de uma operação. |
| q17_4 | Ordinal | Q17.4 · NU09 | 1–5, N/A | Dificuldade para utilizar recursos de acessibilidade necessários. |
| q17_5 | Ordinal | Q17.5 · NU09 | 1–5, N/A | Necessidade de realizar etapas desnecessárias para concluir tarefas. |
| q17_6 | Ordinal | Q17.6 · NU10 | 1–5, N/A | Lentidão durante a utilização de plataformas acadêmicas pelo celular. |
| q17_7 | Ordinal | Q17.7 · NU10 | 1–5, N/A | Dificuldade para utilizar plataformas acadêmicas em conexões de internet mais lentas. |
| q17_8 | Ordinal | Q17.8 · NU10 | 1–5, N/A | Necessidade de repetir operações devido a falhas ou interrupções de conexão. |
| q17_9 | Ordinal | Q17.9 · NU10 | 1–5, N/A | Consumo excessivo de dados móveis durante atividades acadêmicas. |
| q18_1 | Ordinal | Q18.1 · NU01 | 1–5, N/A | Centralização dos materiais e informações por disciplina. |
| q18_2 | Ordinal | Q18.2 · NU02 | 1–5, N/A | Acesso aos conteúdos acadêmicos pelo celular. |
| q18_3 | Ordinal | Q18.3 · NU03 | 1–5, N/A | Navegação simples e facilidade para localizar informações. |
| q18_4 | Ordinal | Q18.4 · NU04 | 1–5, N/A | Envio e recebimento organizado de trabalhos acadêmicos. |
| q18_5 | Ordinal | Q18.5 · NU05 | 1–5, N/A | Comunicação entre alunos e professores. |
| q18_6 | Ordinal | Q18.6 · NU06 | 1–5, N/A | Acompanhamento das atividades e dos prazos de entrega. |
| q18_7 | Ordinal | Q18.7 · NU07 | 1–5, N/A | Notificações sobre materiais, atividades e comunicados. |
| q18_8 | Ordinal | Q18.8 · NU08 | 1–5, N/A | Colaboração e compartilhamento de conhecimentos entre alunos. |
| q18_9 | Ordinal | Q18.9 · NU09 | 1–5, N/A | Interface intuitiva, acessível e eficiente. |
| q18_10 | Ordinal | Q18.10 · NU10 | 1–5, N/A | Desempenho adequado em dispositivos móveis. |
| q18_11 | Ordinal | Q18.11 · NU11 | 1–5, N/A | Calendário acadêmico com atividades e prazos. |
| q18_12 | Ordinal | Q18.12 · NU12 | 1–5, N/A | Pesquisa de materiais, disciplinas e documentos por palavras-chave. |
| q18_13 | Ordinal | Q18.13 · NU13 | 1–5, N/A | Histórico de trabalhos enviados e suas respectivas situações. |
| q18_14 | Ordinal | Q18.14 · NU14 | 1–5, N/A | Confirmação confiável das entregas acadêmicas. |
| q18_15 | Ordinal | Q18.15 · NU15 | 1–5, N/A | Consulta de materiais previamente baixados sem internet. |
| q18_16 | Ordinal | Q18.16 · NU16 | 1–5, N/A | Personalização das notificações por disciplina. |
| q20_relato | Texto | Q20 | Texto livre | Remover dados identificáveis e categorizar |
| q21_relato | Texto | Q21 | Texto livre | Remover dados identificáveis e categorizar |
| q22_relato | Texto | Q22 | Texto livre | Remover dados identificáveis e categorizar |
| q23_relato | Texto | Q23 | Texto livre | Remover dados identificáveis e categorizar |
| q24_relato | Texto | Q24 | Texto livre | Remover dados identificáveis e categorizar |

Vazio corresponde a ausente. N/A é valor categórico fora do cálculo. Valores incompatíveis com as opções do instrumento entram no registro de inconsistência. Guardar a versão do mapa de colunas do Forms para estes IDs e preservar separadamente o arquivo original sob acesso restrito.

## Consolidação quantitativa

Criar tabela inicialmente sem resultados.

| Necessidade | RVF | RVI | MF | MDF | MI | MDI | PF | PI | PP | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| NU01 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU02 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU03 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU04 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU05 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU06 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU07 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU08 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU09 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU10 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU11 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU12 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU13 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU14 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU15 | — | — | — | — | — | — | — | — | — | Aguardando |
| NU16 | — | — | — | — | — | — | — | — | — | Aguardando |

O símbolo “—” representa ausência de dados coletados.

Não representa valor zero.

### Distribuição por item e perfil

| Perfil | Item | Elegíveis | Válidos | 1 | 2 | 3 | 4 | 5 | N/A | Ausentes | Inconsistentes |
|---|---|---|---|---|---|---|---|---|---|---|---|

Registrar contagens e percentuais com denominadores explícitos. Consultar a [metodologia](metodologia-validacao.md).

### Categorização qualitativa

| ID do relato | Código do participante | Pergunta | Tema | Necessidade relacionada | Impacto | Encaminhamento |
|---|---|---|---|---|---|---|

## Registro individual de validação

Os campos preenchidos abaixo constituem a parte documental de cada ficha. A fonte de estados e origens é o [registro de validação](../validacoes/registro-validacao.md). Para NU01 a NU10, a origem é o relato do responsável. Para NU11 a NU16, são os usuários conforme relato do responsável.

| Necessidade | Descrição | Categoria | Status anterior | Frequência / importância / priorização | Status QV01 |
|---|---|---|---|---|---|
| NU01 | Centralizar as informações e os materiais acadêmicos por disciplina. | Conteúdo e acesso acadêmico | Revisão com o responsável; validação com usuários pendente | Q12.1, Q12.2 / Q18.1 / Q19 | Aguardando |
| NU02 | Facilitar o acesso aos conteúdos acadêmicos por dispositivos móveis. | Conteúdo e acesso acadêmico | Revisão com o responsável; validação com usuários pendente | Q12.3, Q12.4 / Q18.2 / Q19 | Aguardando |
| NU03 | Simplificar a navegação e a localização de informações. | Navegação e pesquisa | Revisão com o responsável; validação com usuários pendente | Q13.1, Q13.2 / Q18.3 / Q19 | Aguardando |
| NU04 | Facilitar o envio e o recebimento de trabalhos acadêmicos. | Atividades e entregas | Revisão com o responsável; validação com usuários pendente | Q14.1, Q14.2 / Q18.4 / Q19 | Aguardando |
| NU05 | Melhorar a comunicação entre alunos e professores. | Comunicação e colaboração | Revisão com o responsável; validação com usuários pendente | Q15.1, Q15.2 / Q18.5 / Q19 | Aguardando |
| NU06 | Facilitar o acompanhamento de atividades e prazos de entrega. | Organização e notificações | Revisão com o responsável; validação com usuários pendente | Q16.1, Q16.2 / Q18.6 / Q19 | Aguardando |
| NU07 | Receber notificações sobre atividades, materiais e comunicados importantes. | Organização e notificações | Revisão com o responsável; validação com usuários pendente | Q16.3, Q16.4 / Q18.7 / Q19 | Aguardando |
| NU08 | Promover a colaboração e o compartilhamento de conhecimentos entre alunos. | Comunicação e colaboração | Revisão com o responsável; validação com usuários pendente | Q15.3, Q15.4 / Q18.8 / Q19 | Aguardando |
| NU09 | Proporcionar uma experiência de uso intuitiva, acessível e eficiente. | Qualidade da interação | Revisão com o responsável; validação com usuários pendente | Q17.1, Q17.2, Q17.3, Q17.4, Q17.5 / Q18.9 / Q19 | Aguardando |
| NU10 | Garantir um desempenho adequado em dispositivos móveis. | Qualidade da interação | Revisão com o responsável; validação com usuários pendente | Q17.6, Q17.7, Q17.8, Q17.9 / Q18.10 / Q19 | Aguardando |
| NU11 | Visualizar de forma organizada as atividades acadêmicas e os respectivos prazos em um calendário. | Organização e notificações | Validação relatada pelo responsável; evidências verificáveis pendentes | Q16.5 / Q18.11 / Q19 | Aguardando |
| NU12 | Localizar rapidamente materiais, disciplinas e documentos por palavras-chave. | Navegação e pesquisa | Validação relatada pelo responsável; evidências verificáveis pendentes | Q13.3 / Q18.12 / Q19 | Aguardando |
| NU13 | Acompanhar o histórico de trabalhos enviados e suas respectivas situações. | Atividades e entregas | Validação relatada pelo responsável; evidências verificáveis pendentes | Q14.3 / Q18.13 / Q19 | Aguardando |
| NU14 | Obter confirmação confiável do envio e do recebimento de trabalhos acadêmicos. | Atividades e entregas | Validação relatada pelo responsável; evidências verificáveis pendentes | Q14.4 / Q18.14 / Q19 | Aguardando |
| NU15 | Consultar materiais acadêmicos previamente baixados, mesmo sem conexão com a internet. | Conteúdo e acesso acadêmico | Validação relatada pelo responsável; evidências verificáveis pendentes | Q12.5 / Q18.15 / Q19 | Aguardando |
| NU16 | Personalizar o recebimento de notificações conforme as disciplinas de interesse. | Organização e notificações | Validação relatada pelo responsável; evidências verificáveis pendentes | Q16.6 / Q18.16 / Q19 | Aguardando |

### Campos complementares por ficha

| Campo | Informação inicial |
|---|---|
| Necessidade vinculada à linha anterior | A identificar pelo ID |
| Quantidades válidas e aplicáveis | Aguardando coleta |
| Frequência observada, importância e prioridade relativa | Aguardando análise |
| Evidências qualitativas e resultados por perfil | Aguardando análise |
| Limitações da evidência observada | A registrar |
| Classificação quantitativa, parecer final e justificativa | Pendentes |
| Evidências associadas | Pendentes |
| Responsável pela revisão e data do parecer | A preencher |
| Status oficial | Conforme registro de validação até revisão fundamentada |
