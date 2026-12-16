# DOC-04 — Experiência do usuário

As personas são hipóteses de projeto derivadas das necessidades e dos papéis documentados. Os cenários orientam inspeção e testes futuros. [Levantamento](../01-levantamento-necessidades/DOC-01-levantamento-necessidades.md) · [Perfis](../02-definicao-sistema/perfis/perfis-usuarios.md)

## Personas e contextos

| Persona de projeto | Contexto e objetivo | Necessidade de interação |
|---|---|---|
| Aluna de pós-graduação | Alterna estudo, trabalho e deslocamento. Usa o celular para conferir prazos, entregar arquivos e recuperar materiais anteriores com conexão variável. | Saber em qual turma está, confirmar o envio e reconhecer quais arquivos pode abrir offline. NU02, NU04, NU12, NU14, NU15. |
| Professor responsável | Publica atividades, responde a dúvidas e confere trabalhos de várias turmas. Pode precisar oferecer prazo em uma atividade substituta. | Identificar turma e prazo em cada ação e reconhecer qual versão foi efetivamente recebida. NU04, NU05, NU06, NU13. |
| Administrador acadêmico | Analisa cadastros e pedidos de ingresso antes de habilitar acesso. | Distinguir aprovação de conta e aprovação de ingresso e identificar a pessoa, a oferta e a consequência da decisão. Origem nos perfis e fluxos administrativos. |

## Cenários e tarefas

| Cenário | Ações individuais e colaborativas | Sinal de conclusão | Ponto de observação |
|---|---|---|---|
| A1 · Enviar um PDF | Aluna abre atividade, verifica prazo, seleciona arquivo e confirma. Professor consulta a entrega daquela atividade. | Aluna vê recibo com arquivo e horário. Professor identifica a versão vigente. | Registrar se a aluna confunde anexo pendente com envio concluído e o que faz diante de falha. |
| A2 · Encontrar guia de 2026.1 | Aluna abre Turmas anteriores, pesquisa a oferta e localiza o guia. Em uma tarefa complementar, salva com rede e abre a cópia sem rede. | Disciplina, turma e semestre correspondem ao cenário. A cópia salva abre sem conexão. | Registrar desvios pela oferta atual e como a pessoa identifica a disponibilidade offline. |
| A3 · Comentar uma contribuição | Aluna abre a discussão do grupo na atividade, escolhe uma contribuição e comenta. Colega e professor vinculados consultam a resposta. | O comentário aparece sob a contribuição original para quem tem acesso ao grupo. | Observar se a pessoa distingue comentar uma contribuição de iniciar outra conversa. |
| P1 · Conferir uma entrega | Professor abre a turma, atividade e lista de entregas, identifica a aluna e verifica a versão válida. | O arquivo e o horário correspondem à confirmação mais recente. | Observar a diferença percebida entre lista de entregas, histórico e discussão. |
| ADM1 · Decidir pedido de ingresso | Aluno solicita a oferta. Administrador verifica solicitante e oferta, decide e o aluno consulta o resultado. | Aprovação libera apenas a oferta selecionada. A recusa mantém seu conteúdo restrito. | Observar se o administrador distingue pedidos de ingresso e cadastros. |

## Avaliação documental e próximos testes

A SIM-01 registrou sete conclusões sem ajuda, três com ajuda e uma tentativa incompleta em 11 tentativas fictícias. A tarefa de localizar o guia de 2026.1 concentrou a única tentativa incompleta. O registro motivou destacar **Turmas anteriores**, manter o semestre visível, explicitar o anexo pendente e tornar mais reconhecíveis as ações de conferência e comentário. Esses ajustes são hipóteses a verificar em sessões reais. [Registro e limites da SIM-01](../docs/fechamento-artigo.md#sim-01--avaliação-exploratória-simulada)

Para cada sessão futura, registrar versão, perfil, dispositivo, rede, conclusão sem ajuda, conclusão com ajuda ou abandono, tempo, desvios e facilidade percebida em escala de 1 a 5. Pedir ao participante que indique para qual turma está agindo, quem pode ver o conteúdo e como sabe que concluiu a tarefa. Nas tarefas de grupo, observar se entende a autoria, o encadeamento e o público da resposta. As tarefas ADM1 e de consulta offline são complementos propostos ao roteiro simulado. [Wireframes para inspeção](../08-prototipo-baixa-fidelidade/README.md) · [Critérios de aceite](../03-requisitos/README.md)
