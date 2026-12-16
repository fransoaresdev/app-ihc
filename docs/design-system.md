# APP-IHC — Design system do protótipo Lovable

**Versão 1.3 · 15/12/2026**

Referência visual para o aplicativo React Native em Android e iOS. A inspeção cobriu o [login publicado](https://screenshot-to-interface-4132.lovable.app/), a lista de turmas e a central de serviços no perfil demonstrativo de aluna. Os tokens abaixo foram lidos nos estilos computados da página. A adaptação mobile está indicada nas seções de implementação.

## 1. Cores

Use nomes semânticos em um tema compartilhado. A coluna HEX traz a conversão aproximada para sRGB, com arredondamento a 8 bits, para uso no React Native e no Figma.

| Token CSS                  | Aplicação                    | OKLCH publicado            | HEX       |
| -------------------------- | ---------------------------- | -------------------------- | --------- |
| `--background`             | Fundo interno                | `oklch(99.8% 0.002 250)`   | `#FDFEFF` |
| `--page`                   | Fundo externo                | `oklch(95.2% 0.01 253)`    | `#EBF0F6` |
| `--foreground`             | Texto principal              | `oklch(24% 0.03 255)`      | `#15202D` |
| `--muted-foreground`       | Texto secundário             | `oklch(50% 0.03 256)`      | `#586475` |
| `--card`                   | Superfície de cards          | `oklch(100% 0 0)`          | `#FFFFFF` |
| `--class-card`             | Superfície de turma          | `oklch(97.6% 0.007 250)`   | `#F4F8FC` |
| `--border`                 | Bordas e divisores           | `oklch(90% 0.012 253)`     | `#D9DFE6` |
| `--input`                  | Borda de campo               | `oklch(87.6% 0.02 253)`    | `#CDD7E3` |
| `--primary`                | Ações primárias e foco       | `oklch(35.38% 0.0415 253)` | `#2C3D51` |
| `--primary-strong`         | Ênfase de marca              | `oklch(28.7% 0.033 252.5)` | `#1F2C3B` |
| `--primary-foreground`     | Texto sobre primária         | `oklch(99% 0.006 250)`     | `#F9FCFF` |
| `--primary-soft`           | Acento claro de marca        | `oklch(90% 0.028 253)`     | `#D1E0F1` |
| `--secondary`              | Superfície secundária        | `oklch(96% 0.008 252)`     | `#EEF2F7` |
| `--muted`                  | Superfície discreta          | `oklch(96.2% 0.007 252)`   | `#EFF3F7` |
| `--accent`                 | Realce suave                 | `oklch(94.5% 0.018 252)`   | `#E4EEF9` |
| `--success`                | Texto ou ícone de sucesso    | `oklch(42% 0.09 157)`      | `#145B39` |
| `--success-soft`           | Fundo de sucesso             | `oklch(95% 0.035 157)`     | `#DCF6E5` |
| `--warning`                | Texto ou ícone de alerta     | `oklch(48% 0.09 72)`       | `#7D541A` |
| `--warning-soft`           | Fundo de alerta              | `oklch(96% 0.04 85)`       | `#FEF0D4` |
| `--info`                   | Texto ou ícone de informação | `oklch(45% 0.09 235)`      | `#0F5C80` |
| `--info-soft`              | Fundo informativo            | `oklch(95% 0.025 235)`     | `#DFF2FD` |
| `--destructive`            | Texto ou ação de erro        | `oklch(50% 0.16 25)`       | `#AC3031` |
| `--destructive-soft`       | Fundo de erro                | `oklch(95% 0.03 25)`       | `#FFE7E4` |
| `--destructive-foreground` | Texto sobre ação de erro     | `oklch(99% 0.006 25)`      | `#FFFAFA` |

O protótipo também associa `ring` a `primary`, `card-foreground` e `popover-foreground` a `foreground`, `popover` a `card`, e `secondary-foreground` e `accent-foreground` a `primary-strong`. Reserve o azul-acinzentado para identidade e ação principal. Associe cada cor de estado a um rótulo, como **Em andamento**, **Pendente**, **Aprovada** ou **Recusada**.

## 2. Tipografia

A família declarada é **Manrope**, com fallback do sistema. Tamanhos e alturas de linha abaixo são valores CSS observados no login.

| Uso                         | Tamanho / linha                      | Peso CSS |
| --------------------------- | ------------------------------------ | -------- |
| Título do bloco de abertura | 37,6 / 40,6 no viewport inspecionado | 900      |
| Título de seção             | 18 / 28                              | 900      |
| Texto base                  | 16 / 24                              | 400      |
| Texto de campo              | 16 / 24                              | 500      |
| Rótulo e botão principal    | 14 / 20                              | 700      |
| Texto de apoio              | 12 / 16                              | 400      |
| Sobretítulo                 | 12 / 16                              | 800      |
| Rodapé de demonstração      | 11 / 16,5                            | 400      |

Na versão nativa, registre os arquivos de fonte usados e verifique a disponibilidade dos pesos. Caso a família carregada termine em 800, mapeie 900 para 800. Use o título de abertura como estilo próprio e permita quebra de linha em telas estreitas.

## 3. Espaçamento, formas e elevação

| Elemento                             | Medida CSS observada                                                       |
| ------------------------------------ | -------------------------------------------------------------------------- |
| Unidade de espaçamento               | 4 px                                                                       |
| Distância entre rótulo e campo       | 8 px                                                                       |
| Distância entre grupos do formulário | 16 px                                                                      |
| Campo                                | altura 48 px, raio 18 px, padding horizontal 14 px                         |
| Campo de senha                       | reserva 48 px à direita para o controle de visibilidade                    |
| Botão primário                       | altura 44 px, raio 18 px, padding horizontal 16 px                         |
| Card de perfil demonstrativo         | altura observada 76 px, raio 22 px, padding 12 px, distância interna 12 px |
| Raio base e contêiner do login       | 14 px e 32 px, respectivamente                                             |

Sombras CSS de referência, com a cor descrita pelo token correspondente.

| Token               | Deslocamento X/Y, desfoque e expansão quando declarada | Cor e opacidade      |
| ------------------- | ------------------------------------------------------ | -------------------- |
| `shadow-card`       | 0 / 2 / 3                                              | foreground a 3%      |
| `shadow-button`     | 0 / 7 / 16 / −8                                        | primary-strong a 55% |
| `shadow-app`        | 0 / 24 / 80 / −24                                      | foreground a 22%     |
| `shadow-card-hover` | 0 / 12 / 28 / −14                                      | primary-strong a 25% |

Para o app, use a unidade lógica do React Native, aplique áreas seguras e ajuste as sombras por plataforma. Preserve a hierarquia visual e use feedback de pressionamento no lugar do hover. Faça a altura dos cards crescer com o conteúdo.

## 4. Componentes e templates

Os nomes de código são propostas para reutilização. Reaproveite equivalentes já existentes no repositório.

| Componente         | Anatomia e uso                                                                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`           | Ação primária com preenchimento azul-acinzentado e texto claro. Preserve o rótulo durante carregamento e bloqueie toques repetidos enquanto a operação estiver em curso. |
| `TextField`        | Rótulo acima, campo branco, borda suave e mensagem de erro abaixo quando aplicável. Para senha, controle com rótulo acessível **Mostrar senha** ou **Ocultar senha**.    |
| `DemoProfileCard`  | Card acionável com nome e resumo da função. Variante exclusiva de ambientes de demonstração com dados fictícios.                                                         |
| `ClassCard`        | Estado, semestre, disciplina, turma, professor e ação **Abrir serviços**. A área acionável pode ocupar todo o card.                                                      |
| `ClassContext`     | Disciplina, turma, semestre, estado e professor. Preserve a identificação ao abrir um serviço.                                       |
| `ServiceCard`      | Título de serviço e descrição curta ou contador com contexto. A ação abre o serviço da turma selecionada.                                                                |
| `StatusBadge`      | Texto de estado com cor semântica e fundo suave.                                                                                                                         |
| `BottomNavigation` | Turmas, Avisos e Materiais para aluno e professor. Pedidos, Cadastros e Materiais para a administração. Indique o destino ativo por ícone e texto. |

| Template          | Estrutura observada                                                                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Login             | Marca APP-IHC/UEMA e apresentação. A versão de demonstração inclui seleção de perfil. O formulário tem **E-mail institucional**, **Senha** e **Entrar**. O destino do perfil demonstrativo de aluna é a lista de turmas.      |
| Seleção de turma  | Cabeçalho interno com saudação e lupa que expande a busca, abas **Turmas atuais** e **Turmas anteriores**, cards das turmas e seção **Descobrir turmas** com solicitação de acesso.                                           |
| Serviços da turma | Cabeçalho interno com seta de retorno, contexto da disciplina e cards de Materiais, Atividades, Interações, Calendário, Histórico e Notificações. **Avisos** na navegação inferior é o destino global. |

## Cabeçalho das telas internas

| Elemento           | Padrão obrigatório                                                                                                                                                                                                                                                                                               |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fundo do cabeçalho | Token `header` em **`#2B3C50`** exato em todas as telas internas, incluindo a área segura superior. Aplica-se aos perfis aluno, professor e administrador. O login segue seu template próprio.                                                                                                                   |
| Título e ícones    | Token `onHeader` em `#F9FCFF`. Use o título da tela no cabeçalho e área de toque de 48 × 48 unidades lógicas nos botões de ícone.                                                                                                                                                                                |
| Retorno            | Quando houver tela anterior, exiba uma seta à esquerda com o rótulo acessível **Voltar**. A seta usa o histórico de navegação. Na raiz do fluxo, omita a seta.                                                                                                                                                   |
| Busca              | Nas telas com busca, mostre uma lupa à direita. O campo começa recolhido. Toque na lupa para abrir o campo logo abaixo do cabeçalho e focá-lo. Toque novamente para fechar, limpar a consulta e restaurar a lista sem o termo. A lupa anuncia seu estado e muda o rótulo para **Fechar busca** quando expandida. |
| Contexto da turma  | Mantenha disciplina, turma e semestre visíveis nos serviços. Use **Voltar** para retornar à seleção de turmas a partir da central de serviços.                                                                                                                                                                                    |

No Figma, crie variantes do cabeçalho para raiz, retorno, busca recolhida e busca expandida. Combine retorno e busca quando a tela oferecer as duas ações.

### Estrutura em duas linhas

| Linha      | Esquerda                                                                                                  | Direita                                                                          |
| ---------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Identidade | Ícone oficial do aplicativo (28 × 28 unidades lógicas) e nome **APP-IHC**.                                | Primeiro nome da pessoa autenticada, seguido do ícone de usuário.                |
| Navegação  | Seta de retorno quando houver tela anterior e título da tela. Sem seta, o título ocupa o início da linha. | Lupa somente nas telas com busca. O campo expandido aparece abaixo do cabeçalho. |

As duas linhas e a área segura superior usam `header` (`#2B3C50`). Textos e ícones de interface usam `onHeader` (`#F9FCFF`). Exiba a linha de identidade nas telas autenticadas de aluno, professor e administrador. O login mantém seu template. Cadastro e recuperação de senha mantêm uma única linha de navegação.

No React Native, a área autenticada mantém `HeaderIdentity` a partir da sessão e `InternalScreen` renderiza a linha de navegação. Para a identificação, remova espaços externos e use o primeiro trecho separado por espaço em branco. Mostre **Usuário** se o nome estiver vazio ou ausente. Em telas estreitas, trunque visualmente o primeiro nome em uma linha, com reticências no fim. O nome e o ícone de usuário formam o botão **Minha conta** sem alterar o visual da identificação. O rótulo acessível inclui o primeiro nome completo e o destino.

Use a mesma imagem do ícone do app em `mobile/assets/images/icon.png`, com as cores do PNG oficial. No Figma, componha a faixa de identidade como parte do cabeçalho compartilhado.

A linha de navegação usa o histórico existente. Turmas filtra a lista local e Materiais busca pelo título ou arquivo na API. Fechar a busca restaura a lista sem o termo. Nos serviços, mantenha o contexto de disciplina, turma e semestre abaixo do cabeçalho.

O atalho **Materiais**, com ícone de pasta, abre o serviço de materiais da turma selecionada. Sem turma aberta, o atalho leva a **Materiais salvos** da conta.

Em **Avisos**, liste apenas as turmas em andamento às quais a pessoa tem acesso. Mostre o total de avisos e destaque a contagem de não lidos com um badge de alerta. A leitura é registrada por conta ao tocar em **Abrir conteúdo**.

## 5. Aplicação no React Native e no Figma

- Centralize os tokens em um tema compartilhado. Use os HEX da tabela para as cores e reutilize o mesmo tema em telas novas.
- No Figma, cadastre as cores como variáveis, defina estilos Manrope e componha campos, botões, cards, badges e navegação com variantes.
- Na implementação, defina estados padrão, pressionado, desabilitado, carregando e erro conforme o componente. Em listas, trate carregamento, vazio e falha com rótulos claros.
- Verifique contraste, leitura por TalkBack e VoiceOver, rótulos dos ícones e área de toque confortável em Android e iOS.
- Mantenha login por e-mail e senha, seguido da seleção de turma. Dentro de um serviço, use o identificador da turma na navegação e preserve seu contexto visual.

## 6. Uso recorrente no Codex

Salve este documento em `docs/design-system.md`. No `AGENTS.md` da raiz do repositório, adicione uma regra permanente para alterações de interface.

> Antes de criar ou alterar telas do APP-IHC, leia `docs/design-system.md`. Reutilize o tema, os componentes e o template aplicável. Se faltar uma variante, siga os tokens existentes. Registre na entrega qualquer decisão visual nova.

**Escopo da inspeção.** Os demais perfis, as telas internas dos serviços, as variantes interativas e a renderização nativa permanecem a verificar. As medidas do login refletem o viewport web inspecionado.

## 7. Motion Design — Transições e Microinterações

### Princípios

Use movimento para orientar a mudança de contexto, indicar o efeito de uma ação e mostrar o progresso de uma operação. Mantenha a identidade do cabeçalho e os destinos do menu inferior em posição estável. A linha de navegação e o contexto acadêmico recebem uma mudança breve de opacidade. A transição principal atua na área rolável. Disciplina, turma e semestre continuam visíveis nos serviços.

### Tokens do React Native

O módulo [motion.tsx](../mobile/motion.tsx) centraliza os valores, as curvas e as variantes usadas por `Animated`. O Expo SDK 54 e o React Native 0.81 usam a navegação por estado e os manipuladores de retorno já existentes neste projeto. Expo Router, React Navigation, Reanimated e Gesture Handler foram considerados. A API nativa `Animated` atende aos efeitos atuais de opacidade e transformação sem dependências adicionais. [Animated no React Native 0.81](https://reactnative.dev/docs/0.81/animated)

| Grupo | Tokens |
| --- | --- |
| Duração | `instant` 100 ms, `fast` 150 ms, `standard` 250 ms, `smooth` 300 ms, `slow` 350 ms |
| Duração semântica | `detail` 280 ms, `tab` 180 ms, `dialog` 200 ms |
| Deslocamento | `extraSmall` 4 dp, `small` 8 dp, `medium` 12 dp, `large` 16 dp |
| Escala | `pressed` 0,97, `normal` 1, `dialogInitial` 0,96 |
| Opacidade | `hidden` 0, `visible` 1, `pressed` 0,85, `surface` 0,72 para entrada de conteúdo, `backdrop` 0,6 para o fundo do diálogo |
| Curvas | `standard` ease-in-out, `enter` ease-out, `exit` ease-in e `linear` para movimentos contínuos autorizados pelo contexto |
| Listas | Até três itens iniciais, com intervalo de até 40 ms e sem animação vinculada à rolagem |

### Navegação e componentes

| Fluxo | Padrão |
| --- | --- |
| Inicialização do app → Login | Fade de 350 ms a partir do carregamento interno. O splash do sistema segue o tempo da plataforma. |
| Login → destino do perfil | Fade de 300 ms no conteúdo autenticado. |
| Início → Disciplinas | Referência de fade vertical, 250 ms. No fluxo atual, a lista de turmas já é a tela inicial do perfil. Use a variante vertical ao regressar à lista pelo rodapé a partir da turma. |
| Turma → detalhes e atividade → detalhe com entrega | Entrada horizontal a partir da direita em 280 ms, com deslocamento breve. O envio permanece dentro do detalhe da atividade. |
| Turma → Materiais, Atividades e demais serviços | Entrada horizontal a partir da direita em 250 ms. |
| Abas e destino do menu inferior | Fade de 180 ms e indicador animado. A aba atual ou anterior de Turmas é preservada durante a sessão. Limpe termos de busca ao sair do fluxo. |
| Busca e filtros expansíveis | Entrada vertical de 250 ms. Preserve o foco ao abrir a busca e a limpeza do termo ao fechá-la. |
| Confirmação de substituição | Escala de 0,96 para 1 e fade de 200 ms. A saída usa a curva inversa de aceleração. O retorno do Android fecha o diálogo. |
| Retorno | Entrada da tela anterior a partir da esquerda, em 250 ms. A seta e o botão do Android usam os mesmos destinos. |

- **Botões e cards.** Aplique escala de 0,97 em 100 ms no toque e retorno em 150 ms, com feedback imediato pela superfície. Botões ocupados mantêm rótulo e indicador. Cards interativos sinalizam o toque. Materiais, atividades e avisos usam fade com deslocamento de 4 dp nos primeiros itens ao entrar. O calendário evita reanimar cards ao alternar datas.
- **Mensagens e confirmações.** O componente compartilhado de aviso usa entrada discreta. A confirmação de sucesso inclui um ícone animado e texto, incluindo o recibo de entrega. Avisos de estado, pedidos pendentes e erros permanecem na tela conforme o fluxo. O diálogo e as mensagens temporárias, como validação de campo e revisão de cadastro, desaparecem gradualmente quando o estado é limpo. Mensagens operacionais permanecem disponíveis para leitura pelo tempo do estado que representam.
- **Carregamento.** Use skeleton estático e rótulo no carregamento inicial de listas. Preserve o rótulo em ações ocupadas e use indicador em operações posteriores. Estados vazios e erros usam texto. Buscas e atualizações na mesma turma podem conservar os resultados anteriores até chegar a resposta. A troca de turma reinicia a área de dados da oferta. A inicialização espera a restauração da sessão e conserva uma superfície com indicador para evitar a passagem pelo login ao retornar com sessão ativa.

### Acessibilidade e desempenho

Consulte **Reduzir movimento** na inicialização, acompanhe alterações do sistema e trate a preferência ainda desconhecida como redução ativa. Com a opção ativa, mostre estado, conteúdo e indicadores imediatamente, sem deslocamento ou escala decorativa. Mantenha o texto de feedback, os rótulos e a ordem dos controles. O diálogo expõe o contexto modal ao leitor de tela. [AccessibilityInfo no React Native 0.81](https://reactnative.dev/docs/0.81/accessibilityinfo)

Use `transform` e `opacity` no driver nativo. Cancele animações interrompidas e ao desmontar. Preserve a virtualização quando a lista já a usar. Use 60 FPS como objetivo em aparelho compatível e avalie também Android de entrada. Valide com navegação rápida, pouco espaço vertical, fontes ampliadas, teclado, TalkBack e VoiceOver. Evite animar a tela inteira junto com uma transição nativa, repetir entradas ao rolar, criar ciclos decorativos, inserir atrasos artificiais ou associar informação exclusivamente a movimento.

### Exemplos no app

- Use `InternalScreen` para o conteúdo contextual e escolha a variante semântica, como `detail` para o detalhe da atividade. A faixa de identidade e o rodapé pertencem à área autenticada.
- Use `Button` e `SelectionButton` para feedback de toque e seleção, `useTask({ initialLoading: true })` para listas com carregamento inicial, e `Notice` com tom de sucesso no recibo. Use `ConfirmDialog` quando o fluxo já exigir confirmação e fechamento controlado.
- Aplique `enterIndex` apenas quando a lista se beneficiar de entrada sequencial e mantenha a chave do registro estável durante atualizações.
