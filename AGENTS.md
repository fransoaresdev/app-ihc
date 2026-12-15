# APP-IHC — Instruções do projeto

## Telas mobile

- Use React Native com Expo e TypeScript, seguindo a estrutura do app.
- Antes de criar ou editar uma tela, leia `docs/design-system.md`.
- Use como referência a tela aprovada para aquele fluxo e reutilize
  o tema, os componentes e os templates já existentes.
- Use as cores, a tipografia e os espaçamentos definidos no tema.
  Se o protótipo e o código divergirem em uma decisão visual importante,
  indique a divergência antes de escolher um padrão novo.
- Escreva rótulos e mensagens em português do Brasil.
- Em telas com formulários, trate a área segura e a abertura do teclado
  para que os campos e o botão principal continuem acessíveis.
- Nas telas da turma, mantenha disciplina, turma e semestre visíveis.

## Tela de login

- Aplique o template de autenticação definido no guia visual.
- Use os componentes compartilhados de campo de e-mail, senha e botão.
- Represente os estados inicial, carregando e erro de credenciais.
- Use o serviço de autenticação existente e encaminhe o usuário
  à área do perfil retornado pela API.
