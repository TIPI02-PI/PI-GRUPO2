<div align="center">

<img src="docs/Logo/Lumio.png" alt="Lumio" width="260">

### Transporte escolar seguro, organizado e acompanhado em tempo real.

Conecta responsáveis, motoristas e auxiliares em uma só plataforma.

[![Trello](https://img.shields.io/badge/Trello-quadro%20Lumio-0052CC?logo=trello&logoColor=white)](https://trello.com/b/2Vb50RDD/lumio)
[![Figma](https://img.shields.io/badge/Figma-protótipo-A259FF?logo=figma&logoColor=white)](https://www.figma.com/design/YklZ8NiIhgwh6Qd1facwef/Projeto-Integrador)
[![Fase](https://img.shields.io/badge/fase-acesso%20antecipado-FBBF24)](#)
[![Uso](https://img.shields.io/badge/uso-gratuito-22C55E)](#)
[![Plataformas](https://img.shields.io/badge/Web%20%7C%20Android%20%7C%20iOS-1B2D4F)](#como-rodar)

[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?logo=nodedotjs&logoColor=white)](back-end/)
[![React](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)](front-end/src/)
[![Expo](https://img.shields.io/badge/Expo-React%20Native-000020?logo=expo&logoColor=white)](mobile/)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)](docs/banco.md)

[Telas](#telas) | [Funcionalidades](#funcionalidades) | [Situação](#situação) | [Como rodar](#como-rodar) | [Documentação](#documentação) | [Equipe](#equipe)

</div>

---

> [!NOTE]
> **Acesso antecipado.** Esta é a versão entregue no Projeto Integrador do curso técnico em TI do Senac. O uso é gratuito e aberto, com limites de uso, e toda a infraestrutura usa serviços gratuitos. Monetização só será avaliada depois do PI.

## Telas

<div align="center">

| Início | Rota em operação | Alunos | Minhas rotas |
| :---: | :---: | :---: | :---: |
| <img src="docs/figma/imagens/home-motorista.png" width="180"> | <img src="docs/figma/imagens/rota-escolar-em-operacao.png" width="180"> | <img src="docs/figma/imagens/alunos.png" width="180"> | <img src="docs/figma/imagens/minhas-rotas.png" width="180"> |

<sub>Protótipo do app do motorista. <a href="docs/figma/telas.md">Todas as telas</a> | <a href="https://www.figma.com/design/YklZ8NiIhgwh6Qd1facwef/Projeto-Integrador">Abrir no Figma</a></sub>

</div>

## Funcionalidades

| Perfil | O que faz |
| --- | --- |
| **Responsável** | Cadastra crianças, busca vans, envia contrato, acompanha a viagem e avisa ausências |
| **Motorista** | Gerencia vans, alunos e auxiliares, aceita vínculos, monta rotas e registra embarques |
| **Auxiliar** | Confere a lista da viagem e registra embarques, desembarques e ocorrências |
| **Administrador** | Gerencia contas, permissões e suporte |

A criança não tem conta. O cadastro dela é feito e controlado pelo responsável.

### Como funciona o vínculo

```mermaid
flowchart LR
    A[Responsável cadastra a criança] --> B[Busca uma van]
    B --> C[Solicita vínculo]
    C --> D[Motorista aceita]
    D --> E[Contrato em PDF]
    E --> F[Ambos confirmam]
    F --> G[Criança entra na rota]
```

## Situação

| Módulo | Status |
| --- | :---: |
| Cadastro, login e login com Google | ![](https://img.shields.io/badge/feito-22C55E?style=flat-square) |
| Busca de vans, vínculos e contratos | ![](https://img.shields.io/badge/feito-22C55E?style=flat-square) |
| Verificação de assinatura | ![](https://img.shields.io/badge/desligado-94A3B8?style=flat-square) |
| Recuperação de senha | ![](https://img.shields.io/badge/em%20andamento-FBBF24?style=flat-square) |
| Telas web | ![](https://img.shields.io/badge/em%20andamento-FBBF24?style=flat-square) |
| App mobile | ![](https://img.shields.io/badge/iniciado-FBBF24?style=flat-square) |
| Rotas, viagens e status do aluno | ![](https://img.shields.io/badge/planejado-94A3B8?style=flat-square) |
| Localização em tempo real e notificações | ![](https://img.shields.io/badge/planejado-94A3B8?style=flat-square) |
| Controle de combustível | ![](https://img.shields.io/badge/planejado-94A3B8?style=flat-square) |

## Como rodar

Requisitos: **Node.js 20+** e **MySQL 8**.

<details open>
<summary><b>API</b> (<code>back-end/</code>)</summary>

```bash
cd back-end
npm ci
cp example.env .env         # preencha banco e JWT_SECRET
mysql -u root -p < db.sql   # apaga e recria o banco Lumio
npm run dev
```

</details>

<details>
<summary><b>Web</b> (<code>front-end/src/</code>)</summary>

```bash
cd front-end/src
npm install
npm run dev
```

</details>

<details>
<summary><b>Mobile</b> (<code>mobile/</code>)</summary>

```bash
cd mobile
npm install
npx expo start
```

</details>

> [!WARNING]
> `db.sql` apaga o banco antes de recriar. Em bancos que já têm dados, use as [migrações](docs/migracoes.md).

## Documentação

| | |
| --- | --- |
| [Regras de negócio](docs/regras.md) | Perfis, vínculos, viagens, status e privacidade |
| [API](docs/api.md) | Todos os endpoints |
| [Banco de dados](docs/banco.md) | Tabelas e migrações |
| [Testes](docs/testes.md) | Como rodar os testes da API |
| [Migrações](docs/migracoes.md) | Atualizar bancos já existentes |
| [Figma](https://www.figma.com/design/YklZ8NiIhgwh6Qd1facwef/Projeto-Integrador) | Protótipo e telas ([telas no repositório](docs/figma/telas.md)) |
| [Trello](https://trello.com/b/2Vb50RDD/lumio) | Tarefas e andamento |
| [Atas](docs/sextas/) | Reuniões semanais |

## Equipe

| Nome | Frente |
| --- | --- |
| Igor | Design e mobile |
| Jethomy | Autenticação e LGPD |
| Rafael | Back-end e banco de dados |
| William | Front-end e integração |

<div align="center">
<br>
<sub>Projeto Integrador | Senac | Turma TIPI02 | Grupo 2</sub>
</div>
