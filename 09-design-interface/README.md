# DOC-09 — Design da interface

O [design system v1.3](../docs/design-system.md) é a referência de tokens, componentes e adaptações nativas. A assinatura APP-IHC/UEMA e o ícone oficial identificam o produto. A paleta azul-acinzentada vem do protótipo Lovable documentado no guia. [Tema React Native](../mobile/theme.ts) · [Ícone usado pelo app](../mobile/assets/images/icon.png)

## Especificação visual

| Elemento | Aplicação |
|---|---|
| Cor | Cabeçalho interno `#2B3C50` com texto e ícones `#F9FCFF`. Ação primária `#2C3D51`, texto principal `#15202D` e fundo interno `#FDFEFF`. Estados usam pares semânticos do tema com rótulo textual. |
| Tipografia | Manrope é a referência visual do protótipo, com fallback documentado. Diferencie título, rótulo e apoio por tamanho, peso e posição. Permita quebra em telas estreitas e ampliação de fonte. |
| Espaçamento | Unidade de 4. Usar 8 entre rótulo e campo e 16 entre grupos do formulário. O guia define alvo de 48 × 48 unidades para ícones do cabeçalho. As alturas de campo e botão da referência web são 48 e 44 px. |
| Ícones e navegação | Seta para retorno, lupa para busca, pasta para materiais e identificação de conta com nome e ícone. Ícones acionáveis têm rótulo acessível. A navegação inferior indica o destino ativo por texto e ícone. |
| Formulários | Reutilizar campo, controle de senha e botão. Reservar espaço para validação abaixo do campo ou perto da ação correspondente. Usar área segura e rolagem com teclado aberto. |
| Telas de turma | Cabeçalho, identificação da oferta e serviços em sequência. Manter disciplina, turma, semestre e estado em atividades, materiais, histórico e interações. |
| Movimento | Usar transições compartilhadas nos pontos em que o conteúdo muda. Respeitar a preferência de redução de movimento e manter texto e estados disponíveis durante o feedback. |

## Estados para telas e componentes

| Tela ou componente | Inicial | Em andamento | Sucesso ou resultado | Erro ou vazio |
|---|---|---|---|---|
| Login | E-mail, senha e Entrar | Indicador e ação temporariamente indisponível | Abre a área correspondente ao perfil | Credenciais inválidas exibem mensagem textual e permitem tentar novamente. |
| Turmas e busca | Abas atuais e anteriores, lupa recolhida | Indicador enquanto a lista é carregada | Cards com oferta, semestre e estado | Distinguir ausência de turmas, busca sem resultados e falha de rede. |
| Atividade | Prazo e ação de selecionar arquivo | Anexo pendente antes da confirmação. Indicador durante o envio. | Recibo com nome do arquivo e horário | Mensagem de falha, prazo encerrado ou atividade cancelada. Indicar acesso ao histórico quando disponível. |
| Pedidos de ingresso | Oferta identificada e ação disponível quando elegível | Estado Pendente enquanto se aguarda decisão | Aprovado com acesso à oferta | Recusado com estado visível. Lista administrativa sem itens indica ausência de pedidos. |
| Materiais | Busca e lista contextual | Indicação ao carregar ou salvar | Material aberto ou cópia disponível offline | Diferenciar resultado vazio, falha de download e cópia local ausente. |
| Discussão | Atividade, grupo e contribuições | Indicação ao carregar ou publicar | Resposta visível na contribuição de origem | Separar discussão sem mensagens de indisponibilidade e falha de publicação. |

## Revisão de consistência e acessibilidade

- O guia registra dois contextos para a entrada. A demonstração permite selecionar perfis fictícios. A versão mobile autentica por e-mail e senha. O cabeçalho interno mobile usa duas linhas de identidade e navegação, conforme a adaptação registrada no guia.
- O conjunto de evidências existente inclui teste automatizado de sete pares de cores com razão mínima de 4,5:1 para texto comum. A revisão em Android e iOS ainda precisa conferir hierarquia com fonte ampliada, alvos de toque, rolagem com teclado, foco e anúncio de estado por TalkBack e VoiceOver, além da preferência de redução de movimento.
- Nas telas de envio e ingresso, conferir se a pessoa distingue ação em andamento, decisão pendente, erro e resultado confirmado apenas lendo os rótulos. Na busca, conferir foco ao expandir e restauração da lista ao fechar.

[Componentes compartilhados](../mobile/ui.tsx) · [Cabeçalho interno](../mobile/InternalScreen.tsx) · [Transições](../mobile/motion.tsx) · [Evidência de contraste e pendências](../docs/fechamento-artigo.md)
