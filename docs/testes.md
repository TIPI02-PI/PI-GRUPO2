# Testes

Arquivos em [`back-end/tests/`](../back-end/tests/). Usam `node:test`, nativo do Node. Rode tudo dentro de `back-end/`.

## Assinatura

```bash
node --test tests/assinatura.test.js
```

8 testes de regra rodam sem banco. Os 5 de integração só rodam com a API no ar e estas variáveis definidas:

| Variável | Exemplo |
| --- | --- |
| `TEST_API_URL` | `http://localhost:3000` |
| `TEST_MOTORISTA_EMAIL` / `TEST_MOTORISTA_SENHA` | conta de motorista ativo |
| `TEST_RESPONSAVEL_EMAIL` / `TEST_RESPONSAVEL_SENHA` | conta sem perfil de motorista |

Sem elas, os testes de integração aparecem como `skip`.

## Vínculos e contratos

```bash
LUMIO_TEST_MYSQL=1 node --test tests/vinculos.test.js
```

Cria e apaga um banco temporário. Precisa de `DB_HOST`, `DB_PORT`, `DB_USER` e `DB_PASSWORD` apontando para um MySQL de testes.

No PowerShell, defina as variáveis com `$env:NOME="valor"` antes do comando.
