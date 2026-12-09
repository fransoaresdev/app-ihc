# Regras de negócio preliminares

**Status de RN01 a RN46:** proposta preliminar. A redação descreve o produto pretendido e orienta simulações. A classificação e a aprovação formal seguem pendentes.

## Ingresso nas disciplinas

| Código | Regra |
|---|---|
| RN01 | Somente alunos autenticados poderão solicitar ingresso. |
| RN02 | O aluno não poderá possuir solicitações pendentes duplicadas para a mesma oferta. |
| RN03 | O professor poderá analisar solicitações apenas das ofertas sob sua responsabilidade. |
| RN04 | O administrador autorizado poderá aprovar ou recusar solicitações. |
| RN05 | A aprovação de um dos responsáveis será suficiente para efetivar o vínculo. |
| RN06 | O aluno somente poderá acessar conteúdos restritos após a aprovação. |
| RN07 | O aluno deverá ser informado sobre a decisão. |
| RN08 | O sistema deverá registrar o responsável, a data e a decisão. |
| RN09 | Uma solicitação já decidida não poderá receber uma segunda decisão conflitante. |
| RN10 | O vínculo no aplicativo não representa matrícula acadêmica oficial. |

## Cadastro de usuários

| Código | Regra |
|---|---|
| RN11 | Alunos e professores poderão realizar autocadastro. |
| RN12 | Todo autocadastro deverá ser submetido à aprovação administrativa. |
| RN13 | O perfil de administrador não poderá ser solicitado por autocadastro. |
| RN14 | Somente administradores autorizados poderão aprovar ou recusar cadastros. |
| RN15 | O sistema deverá impedir cadastros duplicados conforme os identificadores definidos. |
| RN16 | Usuários pendentes, recusados ou inativos não poderão acessar funcionalidades acadêmicas restritas. |
| RN17 | O usuário deverá ser informado sobre a situação do cadastro. |
| RN18 | A aprovação do cadastro não implica vinculação automática às disciplinas. |
| RN19 | O sistema deverá registrar as decisões administrativas. |
| RN20 | O usuário deverá possuir mecanismo de recuperação de senha. |

## Autenticação e autorização

| Código | Regra |
|---|---|
| RN21 | A autenticação deverá utilizar e-mail e senha. |
| RN22 | Cada conta deverá possuir um e-mail único. |
| RN23 | Somente usuários aprovados e ativos poderão acessar funcionalidades restritas. |
| RN24 | As funcionalidades disponíveis deverão respeitar o perfil e as permissões do usuário. |
| RN25 | O sistema deverá permitir recuperação de senha. |
| RN26 | O sistema deverá apresentar mensagens claras sobre falhas de autenticação. |
| RN27 | O usuário deverá poder encerrar sua sessão. |
| RN28 | A autenticação não concederá acesso automático às disciplinas. |

## Organização acadêmica

| Código | Regra |
|---|---|
| RN29 | Os cursos e programas deverão estar associados à estrutura de pós-graduação da UEMA. |
| RN30 | Cada oferta de disciplina deverá estar associada a um período letivo. |
| RN31 | Uma disciplina poderá possuir múltiplas ofertas. |
| RN32 | Uma oferta poderá possuir um ou mais professores responsáveis. |
| RN33 | Alunos de diferentes turmas de ingresso poderão participar da mesma oferta, mediante autorização. |
| RN34 | Materiais, atividades, comunicados e entregas deverão estar associados à respectiva oferta. |
| RN35 | O aluno deverá solicitar ingresso em uma oferta específica da disciplina. |
| RN36 | O administrador será responsável pelo gerenciamento da estrutura acadêmica do aplicativo. |
| RN37 | Os conteúdos e participantes de diferentes ofertas deverão permanecer separados. |

## Encerramento das disciplinas

| Código | Regra |
|---|---|
| RN38 | Uma oferta poderá possuir os estados planejada, ativa e encerrada. |
| RN39 | O encerramento deverá preservar os materiais e o histórico acadêmico da oferta. |
| RN40 | Alunos vinculados poderão consultar os conteúdos das ofertas encerradas. |
| RN41 | Ofertas encerradas não poderão receber novas entregas de trabalhos. |
| RN42 | Ofertas encerradas não poderão receber novas publicações acadêmicas. |
| RN43 | Ofertas encerradas não poderão receber novas solicitações de ingresso. |
| RN44 | O sistema deverá distinguir visualmente as ofertas ativas das encerradas. |
| RN45 | O encerramento não deverá excluir os registros acadêmicos existentes. |
| RN46 | Somente usuários autorizados poderão realizar o encerramento de uma oferta. |


## Sobreposições para revisão na Etapa 03

| Identificadores | Ponto de revisão |
|---|---|
| RN20 e RN25 | Ambas tratam de recuperação de senha. Revisar a classificação como requisito funcional. |
| RN18 e RN28 | Ambas separam acesso à conta e às ofertas. Uma descreve a aprovação cadastral e a outra descreve a autenticação. |
| RN16 e RN23 | Ambas delimitam acesso restrito pelo estado da conta. Revisar se os estados complementam um único critério de autorização. |
| RN39 e RN45 | Ambas preservam acervo e histórico no encerramento. Revisar a abrangência dos registros que precisam permanecer disponíveis. |

Na etapa autorizada, revisar também RN26 e RN44 como possíveis requisitos de qualidade da interação ou critérios de aceite e RN08 e RN19 como possíveis requisitos funcionais de auditoria. Preservar todos os identificadores na revisão.

| Identificador | Classificação candidata para revisão em PV15 |
|---|---|
| RN07 | Requisito funcional de informação da decisão de ingresso, com critérios de feedback. |
| RN08 | Requisito funcional de registro e auditoria da solicitação. |
| RN21 | Requisito funcional de autenticação, derivado de DEC07. |
| RN25 | Requisito funcional de recuperação de senha, em sobreposição com RN20. |
| RN26 | Diretriz de interação ou critério de qualidade para erros de autenticação. |
| RN27 | Requisito funcional de encerramento de sessão. |
| RN44 | Diretriz de interface ou critério de comunicabilidade para o estado da oferta. |
