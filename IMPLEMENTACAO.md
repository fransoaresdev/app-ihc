# APP-IHC para Android e iOS

A implementação fica em [mobile](mobile/) e [api](api/). O README original e o protótipo web em template mantêm seu escopo histórico. Referência de aceite em [artigo v1.10](referencias/APP-IHC_Artigo_Cientifico_v1.10.docx), tabelas 3 e 4. A RN01 vigente reserva a decisão ao administrador acadêmico. A figura de interfaces e os fluxos do artigo orientaram a navegação. O [Figma público](https://www.figma.com/community/file/1714282837821215981) respondeu HTTP 403.

## Ambiente local

Use Node.js 24.12+ ou 26, npm e MySQL 8 com InnoDB. Crie um banco vazio por ambiente com uma conta exclusiva e permissões de criação e alteração de tabelas para migrations. Para a operação normal, use somente permissões de leitura e gravação de dados. Exemplo para uma sessão administrativa local com a conta da aplicação já criada.

```sql
CREATE DATABASE ihc_dev CHARACTER SET utf8mb4;
CREATE DATABASE ihc_test CHARACTER SET utf8mb4;
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, REFERENCES, INDEX ON ihc_dev.* TO 'ihc'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, REFERENCES, INDEX ON ihc_test.* TO 'ihc'@'localhost';
```

Em PowerShell, a partir da raiz, prepare a API.

```powershell
Set-Location api
npm.cmd ci
Copy-Item .env.example .env
```

Edite o .env antes de iniciar. DATABASE_URL recebe a URI mysql com a senha codificada para URL. STORAGE é um diretório privado gravável, fora de qualquer raiz HTTP. Use um diretório para cada ambiente. PORT define a porta da API. Para os dados fictícios, defina DEMO_PASSWORD com 8 a 256 caracteres sem espaços nas extremidades. O seed insere registros uma vez em banco vazio, em NODE_ENV=development ou test. Em produção não defina DEMO_PASSWORD.

```powershell
npm.cmd run migrate
npm.cmd run seed
npm.cmd start
```

As migrations são ordenadas pelo nome e registradas em migrations. Faça backup dos arquivos e do banco antes de atualizar. O DDL do MySQL faz commit implícito. Aplique as migrations em um único processo e revise o estado do banco se um DDL for interrompido.

A migration `003.sql` adiciona os cadastros e os códigos de senha. Para habilitar os e-mails, configure `RESEND_API_KEY` e `ACCOUNT_EMAIL_FROM` no ambiente da API, usando um remetente do domínio verificado. No app, a administração analisa o vínculo em **Cadastros** e concede o perfil de aluno ou professor. Após a aprovação, o e-mail contém uma senha inicial de uso único, válida por 24 horas. Em **Esqueceu a senha**, selecione **Já tenho um código ou senha inicial** para definir a senha definitiva. Códigos solicitados pela recuperação expiram em 30 minutos. [Documentação da API de e-mail](https://resend.com/docs/api-reference/emails/send-email)

Para validação e entrega use NODE_ENV=production, TLS_KEY e TLS_CERT apontando para os arquivos PEM da chave e da cadeia confiável para o domínio. Sem ambos, só development aceita HTTP. Reserve HTTP para desenvolvimento local isolado. Mantenha chaves fora do Git. Os horários persistidos são UTC e o app mostra a hora local.

Em outro terminal na raiz, prepare o cliente.

```powershell
Set-Location mobile
npm.cmd ci
Copy-Item .env.example .env
```

Defina EXPO_PUBLIC_API_URL com a origem da API acessível pelo aparelho, incluindo a porta. Evite localhost no aparelho físico. A variável é pública e embutida no pacote. Execute `npm.cmd start` e abra em cliente Expo compatível com SDK 54 ou build de desenvolvimento. Para exportar com o endereço real configurado, execute `npm.cmd run bundle`. Os arquivos em dist são bundles JavaScript/Hermes. A instalação nativa exige build Android ou iOS.

## Percurso de conferência

Todas as contas usam o domínio @example.org e a senha definida no seed.

1. Entre com aluno. Em Minhas disciplinas, solicite acesso a Engenharia de Software B. Confira Pendente. Entre com admin e decida. Volte como aluno e atualize. Para testar recusa em separado use colega.
2. Como professor, abra IHC A 2026.2 e publique um TXT e uma atividade com prazo local futuro. Como aluno, abra a notificação, pesquise pelo título e salve o material. As notificações usam a turma escolhida como filtro. Troque de turma pelo cabeçalho.
3. Em Calendário, escolha uma data. Abra a atividade, selecione um arquivo de até 15 MB e envie. Confira o recibo, reenvie outro e veja o Histórico. Como professor, abra a atividade e confira a versão válida. Substitua a atividade e confirme que a original preserva as entregas. O envio na substituta é facultativo para quem já entregou.
4. Teste perguntas e respostas na discussão da atividade. O grupo Azul inclui aluno, colega e professor. Visitante pertence à turma e ao grupo Verde. Respostas são vinculadas à contribuição de origem.
5. Busque 2026.1, abra IHC B encerrada e salve guia.txt. Volte às turmas, ative modo avião, reabra o app mantendo a sessão e acesse Materiais salvos. Confira turma, semestre e texto. TXT, MD e CSV têm leitor local. Demais formatos usam a folha de compartilhamento e dependem de leitor instalado. Ao sair, o acesso à lista exige novo login. Cópias ficam separadas por conta no diretório do aplicativo.
6. Em ambos os sistemas verifique fontes ampliadas, telas estreitas, teclado, rolagem vertical, retorno, indicação de carregamento, falha de rede e repetição. Confira a resposta com TalkBack e VoiceOver. Este roteiro ainda exige execução em aparelho.

## Testes reproduzíveis

Para integração, use um .env de teste exclusivo em api, com NODE_ENV=test, DATABASE_URL apontando para ihc_test vazio, STORAGE separado e DEMO_PASSWORD definido. Execute migrate e seed antes do teste. A suíte modifica o cenário, portanto use um novo banco ihc_test_ seguido de dígitos ou restaure o cenário inicial para repetir. A falha EEXIST é intencional e testa a preservação da versão válida.

```powershell
Set-Location api
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
Set-Location ../mobile
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run bundle
```

## Matriz e evidências de 14/12/2026

O teste [integration.test.ts](api/integration.test.ts) iniciou Express em loopback e exercitou HTTP e MySQL 8.0.46 isolado com as duas migrations aplicadas e reaplicadas e seed fictício. Passaram cinco cenários e o teste agregador. [checks.test.mjs](mobile/checks.test.mjs) passou nos dois testes em Node. Lint e TypeScript foram executados nos dois projetos.

| Requisitos implementados | Módulos | Evidência e limite |
|---|---|---|
| RF01, RF08, RF12 | academic, files, Workspace | Publicação, busca e download por turma e publicação da substituta via HTTP |
| RF02, RF07 | academic, Workspace | Consulta de prazos pela API. Seleção de data e abertura implementadas no app |
| RF03, RF09, RF17, RF18 | submissions, academic, Workspace | Prazo vencido, repetição simultânea, falha de armazenamento, histórico, isolamento por aluno, conferência docente e substituição |
| RF04, RF06 | interactions, Workspace | Autoria, resposta vinculada, recusa entre grupos e atividades e professor sem grupo |
| RF05, RF11 | notices, Workspace | Filtro por turma e identificadores de destino testados via API |
| RF10 | Saved, offline | Leitura de TXT em disco com adaptador Node, identificação e aviso de cópia ausente |
| RF13 a RF16 | access, App | Login válido e inválido, pendência, aprovação, recusa e consulta à turma encerrada |
| RNF01, RNF02 | App, Workspace, ui | Área segura, rolagem vertical, retorno e contexto. Inspeção de código e bundles |
| RNF03 | ui | Sete pares de cores com contraste mínimo de 4,5 para 1 em teste automatizado |
| RNF04 | ui, Saved, Workspace | Indicador durante carregamento e erro textual. Inspeção de código |

Windows com Node 26.13.1. Exportação Expo para Android e iOS com endereço HTTPS ilustrativo. Não havia adb no PATH nem no local padrão do SDK Android. Xcode e simulador iOS indisponíveis no Windows. Faltam execução nativa, validação de TLS com servidor de entrega, testes de toque, acessibilidade e modo avião. A SIM-01 permanece uma simulação acadêmica. Os testes de software não representam sessões com participantes.

## Decisões e limites

- A sessão usa token aleatório com validade de sete dias, hash no servidor e SecureStore no cliente. O servidor controla autorização e prazos. A turma, usuários e grupos são provisionados no banco.
- A API recebe arquivos binários com nomes separados da chave aleatória de armazenamento. O reenvio reutiliza a chave enquanto o mesmo anexo permanece selecionado. A transação bloqueia a turma nas escritas e mantém uma entrega por aluno e atividade, com referência composta à versão válida. O recibo só sai após commit.
- Banco e disco são recursos separados. Uma falha de banco após gravar um arquivo pode deixar um arquivo privado sem referência. Antes de limpeza operacional, confira as chaves de materials e versions com as escritas suspensas. Evite expor STORAGE por servidor estático.
- A abertura de formatos externos permite enviar uma cópia a outro aplicativo. Valide essa experiência e a política de retenção no ambiente de entrega.
