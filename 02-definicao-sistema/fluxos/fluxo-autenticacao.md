# Autenticação

A autenticação deverá utilizar e-mail e senha para todos os perfis.

Fluxo conceitual:

```mermaid
flowchart TD
    A[Informar e-mail e senha] --> B{Credenciais válidas?}
    B -->|Não| C[Informar falha de autenticação]
    B -->|Sim| D{Conta aprovada e ativa?}
    D -->|Não| E[Informar situação da conta]
    D -->|Sim| F[Identificar perfil e permissões]
    F --> G[Disponibilizar interface autorizada]
```

A matrícula acadêmica ou funcional será utilizada como identificador de vínculo institucional, e não como credencial de autenticação.

A aprovação do cadastro não concederá automaticamente acesso às ofertas de disciplinas.

Toda a autenticação será simulada no protótipo.

Consulte o [DOC-02](../documento-visao/DOC-02-visao-produto.md).
