# DOC-03 — Requisitos do APP-IHC

Versão de trabalho para revisão. O catálogo conserva os identificadores do [artigo v1.10, tabelas 3 e 4](../referencias/APP-IHC_Artigo_Cientifico_v1.10.docx). A prioridade proposta indica o recorte de avaliação: **P1** para percursos principais e condições que os habilitam, **P2** para percursos complementares.

## Requisitos funcionais

| ID | Capacidade | Origem | Prioridade | Critério de aceitação |
|---|---|---|---|---|
| RF01 | Consultar materiais da turma | NU01, NU03 | P1 | Abrir uma oferta vinculada e localizar um material publicado nela. |
| RF02 | Consultar atividade e prazo | NU06 | P1 | O detalhe indica a data e a hora limite para entrega. |
| RF03 | Enviar trabalho | NU04, NU14 | P1 | O anexo fica pendente até o envio. Após confirmação, exibir recibo com nome do arquivo e horário. O professor encontra a entrega na mesma atividade. |
| RF04 | Tirar dúvida na atividade | NU05 | P2 | A resposta docente aparece vinculada à pergunta na atividade de origem. |
| RF05 | Abrir conteúdo a partir de notificação | NU07 | P2 | O aviso de nova atividade abre a atividade correspondente na turma correta. |
| RF06 | Colaborar em grupo | NU08 | P1 | O comentário aparece na contribuição original para os integrantes autorizados. Um usuário da turma que pertença a outro grupo fica sem acesso à discussão. |
| RF07 | Consultar calendário | NU06, NU11 | P2 | Selecionar uma data com prazo e abrir a atividade listada naquele dia. |
| RF08 | Buscar materiais | NU03, NU12 | P1 | Buscar por palavra-chave na turma escolhida e abrir o resultado correspondente. |
| RF09 | Consultar histórico de trabalhos | NU13, NU14 | P1 | Identificar a atividade, o estado de envio e a versão válida. O histórico apresenta entregas, sem notas. |
| RF10 | Ler material salvo offline | NU15 | P1 | Salvar com conexão e abrir a cópia sem rede com a sessão mantida. Se a cópia estiver ausente, exibir o motivo. |
| RF11 | Filtrar avisos por oferta | NU07, NU16 | P2 | Selecionar a turma e ver seus avisos com destino para o conteúdo correspondente. |
| RF12 | Publicar material e atividade | NU01, NU06 | P1 | O professor responsável publica um material e uma atividade com prazo. Um aluno vinculado encontra os dois itens. |
| RF13 | Entrar com e-mail e senha | Fluxo de autenticação | P1 | A entrada válida abre a área do perfil retornado pela API. Credenciais inválidas mantêm o login e exibem erro. |
| RF14 | Selecionar e trocar de turma | NU03 | P1 | Ao trocar a oferta, disciplina, turma, semestre e conteúdo passam a refletir a nova seleção. |
| RF15 | Consultar turmas anteriores | NU03, NU12 | P1 | Localizar a oferta por disciplina ou semestre e consultar seu acervo e histórico. O encerramento bloqueia novas entregas, publicações e pedidos de ingresso. |
| RF16 | Solicitar e decidir ingresso | RN01 do artigo | P1 | O aluno acompanha a pendência. A decisão administrativa libera somente a oferta solicitada quando aprovada e mantém o bloqueio quando recusada. |
| RF17 | Publicar atividade substituta | RN05 do artigo | P1 | A original é cancelada e preserva as entregas. A substituta tem identificação e prazo próprios. Quem já entregou pode optar por enviar novamente. |
| RF18 | Reenviar na mesma atividade | RN06 do artigo | P1 | Com prazo aberto, um reenvio confirmado se torna a versão válida. Se falhar, a versão anterior continua válida no histórico e na conferência docente. |

## Requisitos não funcionais

| ID | Qualidade | Origem | Prioridade | Critério de aceitação |
|---|---|---|---|---|
| RNF01 | Adequação ao celular | NU02 | P1 | Percorrer fluxos prioritários em tela estreita sem rolagem horizontal. Com teclado aberto, alcançar campos e ação principal. |
| RNF02 | Navegação previsível | NU03, NU09 | P1 | Identificar a posição no fluxo, reconhecer ações equivalentes pelos rótulos e retornar à origem com o contexto pertinente. |
| RNF03 | Legibilidade e acessibilidade visual | NU09 | P1 | Texto comum com contraste de pelo menos 4,5:1. Estados têm rótulos textuais. Verificar ampliação de fonte e rótulos de controles em aparelho. |
| RNF04 | Feedback de espera | NU10 | P1 | Ao carregar material, mostrar andamento e depois conteúdo ou falha com ação de recuperação. O tempo percebido requer avaliação em condições de uso definidas. |

## Histórias prioritárias

| Perfil | História | Aceite |
|---|---|---|
| Aluno | Quero anexar e reenviar meu trabalho pelo celular para saber qual arquivo vale. | RF02, RF03, RF09, RF18 |
| Aluno | Quero encontrar o guia do semestre anterior e salvá-lo para estudar sem internet. | RF08, RF10, RF14, RF15 |
| Aluno | Quero responder a uma contribuição no meu grupo para manter a conversa junto da atividade. | RF06 |
| Professor | Quero conferir a entrega vigente de uma aluna e preservar o histórico ao publicar uma substituta. | RF12, RF17, RF18 |
| Administrador acadêmico | Quero verificar o pedido de ingresso antes de liberar a turma correta. | RF16 |

## Revisão das regras e cobertura

A classificação preserva as referências da [Etapa 02](../02-definicao-sistema/regras-negocio/regras-preliminares.md). Os IDs RN do artigo pertencem a outra lista. Use o documento de origem ao citá-los, em particular na decisão de ingresso, que o artigo v1.10 atribui ao administrador acadêmico.

| Regras da Etapa 02 | Classificação e encaminhamento |
|---|---|
| RN01–RN10, RN35 | Elegibilidade, decisão, registro e comunicação de ingresso. RN03 e RN05 precisam de revisão para compatibilidade com a decisão administrativa do artigo. RN07 e RN08 entram no aceite do fluxo. RN10 delimita o vínculo ao aplicativo. |
| RN11–RN20 | Cadastro limitado a aluno e professor, decisão administrativa e comunicação de estado. RN16 e RN23 convergem no controle de acesso por estado de conta. RN18 e RN28 separam aprovação da conta e vínculo à oferta. |
| RN21–RN28 | Autenticação, unicidade de e-mail, autorização e saída. RN20 e RN25 descrevem a mesma capacidade de recuperação. RN26 complementa o aceite da falha de login. |
| RN29–RN34, RN36–RN37 | Estrutura acadêmica, papéis e isolamento entre ofertas. Curso ou programa e múltiplos docentes estão na visão conceitual. A API local representa a oferta com disciplina, turma, semestre e um docente responsável. |
| RN38–RN46 | Ciclo de vida da oferta. RN39 e RN45 cobrem preservação de conteúdo e registros. RN44 é critério visual. O esquema local distingue oferta aberta de encerrada. A gestão do ciclo completo permanece como diferença de escopo. |

Cadastro, aprovação, senha inicial e recuperação têm evidência técnica com provedor simulado. A entrega real de e-mail permanece pendente. O filtro RF11 cobre parte de NU16. Preferências de notificação e visualização da entrega pelo professor como evento separado do recibo ainda exigem verificação específica. A prioridade e as regras preliminares seguem sujeitas a revisão formal. [Evidências técnicas](../docs/fechamento-artigo.md) · [Rastreabilidade da Etapa 02](../02-definicao-sistema/rastreabilidade/matriz-rastreabilidade.md)
