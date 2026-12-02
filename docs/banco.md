# Banco de dados

MySQL 8. O esquema completo está em [`back-end/db.sql`](../back-end/db.sql).

> `db.sql` começa com `DROP DATABASE IF EXISTS Lumio`. Use só em instalação nova. Para bancos existentes, rode as migrações em `back-end/migrations/` em ordem.

## Tabelas

### Pessoas

| Tabela | Guarda |
| --- | --- |
| `representante` | Conta de usuário (nome, email, senha, documento, Google, papel) |
| `motorista` | Perfil de motorista ligado a um representante |
| `auxiliar` | Perfil de auxiliar ligado a um representante |
| `enderecos` | Endereço do usuário |
| `recuperacao_senha` | Tokens de redefinição de senha |

### Alunos e escolas

| Tabela | Guarda |
| --- | --- |
| `aluno` | Criança: escola, van, turno, nascimento, observações |
| `representante_aluno` | Quem é responsável por qual criança |
| `pontos_aluno` | Pontos de embarque e desembarque |
| `escola` | Escolas com endereço e coordenadas |

### Vans e contratos

| Tabela | Guarda |
| --- | --- |
| `van` | Placa, capacidade, combustível, consumo médio |
| `van_escola` | Escolas atendidas por cada van |
| `vinculo` | Relação responsável, aluno, van e motorista |
| `contrato` | PDF do contrato e confirmações das duas partes |

### Operação

| Tabela | Guarda |
| --- | --- |
| `rotas` | Rotas de ida e volta de cada van |
| `rota_parada` | Ordem das paradas |
| `viagens` | Cada execução de rota, com início, fim e distância |
| `viagem_aluno` | Status de cada criança na viagem |

### Fora desta fase

| Tabela | Guarda |
| --- | --- |
| `assinaturas_motorista` | Assinatura paga. Não usada no acesso antecipado |

## Migrações

| Arquivo | O que faz |
| --- | --- |
| `001_contratos_vinculos.sql` | Adiciona motorista ao vínculo e PDF/confirmações ao contrato |
