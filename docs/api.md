# API

Base local: `http://localhost:3000/api`

Rotas marcadas com **Auth** exigem o cabeçalho `Authorization: Bearer <token>`, obtido no login.

## Usuários

| Método | Rota | Auth | Corpo |
| --- | --- | --- | --- |
| POST | `/usuarios/cadastro` | | `nome, email, senha, tipo_documento (CPF/CNPJ), documento` |
| POST | `/usuarios/login` | | `email, senha` |
| POST | `/usuarios/login/google` | | `google_id, email, nome, foto` |
| POST | `/usuarios/esqueci-senha` | | Não implementada |
| POST | `/usuarios/redefinir-senha` | | Não implementada |
| POST | `/usuarios/endereco` | Sim | `cep, numero, bairro, cidade, estado` (obrigatórios), `logradouro, complemento, latitude, longitude` |

## Vans e vínculos

| Método | Rota | Auth | Uso |
| --- | --- | --- | --- |
| GET | `/vans?escola=&regiao=` | Sim | Busca vans por escola e bairro/cidade. Filtros opcionais |
| POST | `/vinculos` | Sim | `{ "aluno_id": 1, "van_id": 2 }`. Retorna `vinculo_id` e `contrato_id` |
| GET | `/vinculos` | Sim | Solicitações enviadas (responsável) ou recebidas (motorista) |

## Contratos

| Método | Rota | Auth | Uso |
| --- | --- | --- | --- |
| PUT | `/contratos/:id/pdf` | Sim | Envia PDF (`Content-Type: application/pdf`, até 2 MiB). Bloqueado após a primeira confirmação |
| GET | `/contratos/:id/pdf` | Sim | Baixa o PDF (só participantes) |
| POST | `/contratos/:id/confirmacoes` | Sim | Confirma o contrato. A segunda confirmação ativa contrato e vínculo |

## Assinatura

Desligada nesta fase. Com `ASSINATURA_OBRIGATORIA=false`, todo motorista ativo é liberado.

| Método | Rota | Auth | Uso |
| --- | --- | --- | --- |
| GET | `/assinatura/status` | Sim | Situação de acesso do motorista |
| GET | `/assinatura/verificar-acesso` | Sim | 200 se liberado, 403 se não for motorista ou estiver bloqueado |

Para proteger novas rotas profissionais:

```js
router.get("/rota", autenticar, exigirAssinaturaAtiva, controlador);
```

## Respostas de erro

| Código | Significado |
| --- | --- |
| 400 | Dados inválidos ou faltando |
| 401 | Token ausente ou inválido |
| 403 | Sem permissão |
| 409 | Conflito (ex.: email já cadastrado) |
