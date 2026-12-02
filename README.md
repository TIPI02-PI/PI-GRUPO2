# Lumio

Plataforma de transporte escolar que conecta responsáveis, motoristas e auxiliares. Projeto Integrador do curso técnico em TI do Senac (turma TIPI02, grupo 2).

## Fase atual: acesso antecipado

O Lumio será entregue no PI como versão de acesso antecipado:

- uso gratuito, sem cobrança de nenhum perfil;
- cadastro aberto, com limites de uso a definir (ex.: número de vans por motorista);
- infraestrutura apenas com serviços gratuitos;
- assinatura paga existe no código, mas fica desligada (`ASSINATURA_OBRIGATORIA=false`).

Monetização só será discutida depois da entrega do PI.

## O que o sistema faz

| Perfil | Principais funções |
| --- | --- |
| Responsável | Cadastra crianças, busca vans, solicita vínculo, envia contrato, acompanha a viagem e avisa ausências |
| Motorista | Cadastra vans, gerencia alunos e auxiliares, aceita vínculos, monta rotas e registra embarques |
| Auxiliar | Confere a lista da viagem e registra embarques, desembarques e ocorrências |
| Administrador | Gerencia contas, permissões e suporte |

A criança não tem conta. O cadastro dela é feito e controlado pelo responsável.

## Situação do desenvolvimento

| Módulo | Situação |
| --- | --- |
| Cadastro, login e login com Google | Feito (API) |
| Recuperação de senha | Rota criada, sem implementação |
| Busca de vans, vínculos e contratos em PDF | Feito (API) |
| Verificação de assinatura | Feito, desligado nesta fase |
| Telas web (login, cadastro, dashboard, mapa) | Em andamento |
| App mobile (Expo) | Iniciado |
| Rotas, viagens e status do aluno | Planejado (tabelas prontas) |
| Localização em tempo real e notificações | Planejado |
| Controle de combustível | Planejado |

## Tecnologias

| Parte | Stack | Pasta |
| --- | --- | --- |
| API | Node.js, Express 5, MySQL, JWT | `back-end/` |
| Web | React 19, Vite, Leaflet | `front-end/src/` |
| Mobile | React Native, Expo | `mobile/` |
| Mapas | OpenStreetMap, Nominatim, OSRM, ViaCEP | |

## Como rodar

Requisitos: Node.js 20+ e MySQL 8.

**API**

```bash
cd back-end
npm ci
cp example.env .env      # preencha banco e JWT_SECRET
mysql -u root -p < db.sql   # apaga e recria o banco Lumio
npm run dev
```

**Web**

```bash
cd front-end/src
npm install
npm run dev
```

**Mobile**

```bash
cd mobile
npm install
npx expo start
```

## Documentação

| Arquivo | Conteúdo |
| --- | --- |
| [docs/regras.md](docs/regras.md) | Regras de negócio e fluxos |
| [docs/api.md](docs/api.md) | Endpoints da API |
| [docs/banco.md](docs/banco.md) | Tabelas do banco |
| [back-end/tests/README.md](back-end/tests/README.md) | Como rodar os testes |
| [docs/figma/](docs/figma/) | Protótipo e telas |
| [docs/sextas/](docs/sextas/) | Atas semanais |

## Equipe

Igor, Jethomy, Rafael e William.