# APP-IHC — Design system do protótipo Lovable

**Versão 1.1 · 15/12/2026**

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
| `ClassContext`     | Disciplina, turma, semestre, estado e professor. Exiba **Trocar turma** na central e preserve a identificação ao abrir um serviço.                                       |
| `ServiceCard`      | Título de serviço e descrição curta ou contador com contexto. A ação abre o serviço da turma selecionada.                                                                |
| `StatusBadge`      | Texto de estado com cor semântica e fundo suave.                                                                                                                         |
| `BottomNavigation` | Turmas, Avisos e Conta. Indique o destino ativo por ícone e texto. Associe o contador de avisos a um rótulo acessível.                                                   |

| Template          | Estrutura observada                                                                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Login             | Marca APP-IHC/UEMA e apresentação. A versão de demonstração inclui seleção de perfil. O formulário tem **E-mail institucional**, **Senha** e **Entrar**. O destino do perfil demonstrativo de aluna é a lista de turmas.      |
| Seleção de turma  | Cabeçalho interno com saudação e lupa que expande a busca, abas **Turmas atuais** e **Turmas anteriores**, cards das turmas e seção **Descobrir turmas** com solicitação de acesso.                                           |
| Serviços da turma | Cabeçalho interno com seta de retorno, contexto da disciplina, ação **Trocar turma** e cards de Materiais, Atividades, Interações, Calendário, Histórico e Notificações. **Avisos** na navegação inferior é o destino global. |

## Cabeçalho das telas internas

| Elemento           | Padrão obrigatório                                                                                                                                                                                                                                                                                               |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fundo do cabeçalho | Token `header` em **`#2B3C50`** exato em todas as telas internas, incluindo a área segura superior. Aplica-se aos perfis aluno, professor e administrador. O login segue seu template próprio.                                                                                                                   |
| Título e ícones    | Token `onHeader` em `#F9FCFF`. Use o título da tela no cabeçalho e área de toque de 48 × 48 unidades lógicas nos botões de ícone.                                                                                                                                                                                |
| Retorno            | Quando houver tela anterior, exiba uma seta à esquerda com o rótulo acessível **Voltar**. A seta usa o histórico de navegação. Na raiz do fluxo, omita a seta.                                                                                                                                                   |
| Busca              | Nas telas com busca, mostre uma lupa à direita. O campo começa recolhido. Toque na lupa para abrir o campo logo abaixo do cabeçalho e focá-lo. Toque novamente para fechar, limpar a consulta e restaurar a lista sem o termo. A lupa anuncia seu estado e muda o rótulo para **Fechar busca** quando expandida. |
| Contexto da turma  | Mantenha disciplina, turma e semestre visíveis nos serviços. **Trocar turma** continua sendo uma ação distinta de **Voltar**.                                                                                                                                                                                    |

No Figma, crie variantes do cabeçalho para raiz, retorno, busca recolhida e busca expandida. Combine retorno e busca quando a tela oferecer as duas ações.

No React Native, use `InternalScreen` para compartilhar o cabeçalho entre os três perfis e nas telas de cadastro e recuperação de senha. A seleção de turmas usa o filtro local. Materiais mantém a busca por título ou arquivo na API da turma. Ao fechar a busca, a lista sem filtro volta a ficar visível, mesmo se uma consulta anterior ainda estiver carregando.

Use a mesma ação para a seta e o botão físico de retorno do Android. A tela de serviços retorna à seleção de turmas, as notificações abertas por **Avisos** retornam ao filtro por turma e os detalhes retornam ao serviço que os abriu. A navegação inferior mantém os destinos de cada perfil.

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
