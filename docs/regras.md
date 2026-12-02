# Regras de negócio

## Contas e perfis

- Todo acesso começa por uma conta comum (dados básicos, credenciais e aceite dos termos).
- Uma pessoa pode ter mais de um perfil.
- Responsáveis e crianças: cadastro gratuito.
- Motoristas: perfil profissional liberado direto nesta fase. A cobrança por assinatura fica para depois do PI.
- Auxiliares: cadastrados ou convidados por um motorista.
- Criança não tem conta e precisa de pelo menos um responsável.

## Limites do acesso antecipado

A definir pela equipe. Sugestões em discussão:

- quantidade máxima de vans por motorista;
- quantidade máxima de alunos por van;
- tamanho máximo do contrato em PDF (hoje 2 MiB).

## Vínculo e contrato

O contrato é firmado fora da plataforma. O Lumio só guarda o PDF e registra as confirmações.

1. Responsável cadastra a criança com escola, turno e pontos de embarque.
2. Responsável busca uma van ou recebe convite do motorista.
3. Uma parte envia a solicitação de vínculo e a outra aceita.
4. Qualquer uma das partes envia o PDF do contrato.
5. As duas partes confirmam. A segunda confirmação ativa contrato e vínculo.
6. Motorista associa a criança à rota.

Estados do contrato: aguardando envio, aguardando confirmação, ativo, encerrado, vencido.

Só as partes e administradores acessam o contrato.

## Vans

- Cada van tem seus próprios alunos, auxiliares, contratos, rotas e custos.
- Van desativada não inicia viagens, mas o histórico é mantido.
- A busca pública mostra apenas: transportador, identificação da van, escolas, regiões, turnos e vagas. Nunca endereço, localização ou dados de crianças.

## Viagens

**Ida:** lista de esperados, conferência de ausências, início da viagem, embarques, chegada à escola, encerramento.

**Volta:** lista de retorno, embarques na escola, trajeto, entrega no destino, encerramento.

- A viagem só encerra quando todas as crianças têm status final ou justificativa.
- Aviso de ausência retira a parada da rota do dia.
- Toda mudança de status registra usuário, data e hora.

### Status da criança

| Status | Quando |
| --- | --- |
| Previsto | Programada para a viagem |
| Não irá | Ausência avisada pelo responsável |
| Aguardando embarque | Van ainda não passou |
| Embarcado | Entrada confirmada |
| Não localizado | Van no ponto, criança não encontrada |
| Chegou à escola | Desembarque confirmado na escola |
| Em retorno | Embarcada na volta |
| Entregue | Desembarque final confirmado |
| Ausente sem aviso | Não embarcou e não havia aviso |
| Viagem cancelada | Viagem não aconteceu |

## Localização e notificações

- Localização compartilhada só durante viagem ativa e só com responsáveis daquela viagem.
- Notificações: início da viagem, embarque, chegada, atraso, retorno, entrega, cancelamento, vínculo e contrato.
- Na web, notificações dentro do sistema e pelo navegador quando autorizado.

## Combustível

```text
litros = distância (km) / consumo (km/L)
custo  = litros x preço por litro
```

Exemplo: 100 km a 10 km/L com litro a R$ 6,00 = 10 L e R$ 60,00.

- Calculado por van, por viagem, dia e mês.
- Mudança de preço vale a partir da data informada e não altera períodos fechados.
- Valores sempre exibidos como estimativa.

## Privacidade (LGPD)

- Autorização do responsável antes de cadastrar a criança.
- Acesso limitado ao perfil e aos vínculos do usuário.
- Retenção definida para contratos, localização e histórico.
- Possibilidade de revogar acesso e encerrar vínculo.

## Depois do PI

Itens fora do escopo desta fase:

- assinatura paga do motorista (planejado: R$ 15 a R$ 20 por mês, com cobrança por van adicional);
- pagamento do transporte pela plataforma.
