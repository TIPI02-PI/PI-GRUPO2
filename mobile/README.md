<div align="center">
  <img src="./assets/lumio.png" alt="Lumio" width="180">

  # Lumio Mobile

  Aplicativo de transporte escolar desenvolvido com React Native e Expo.

  [![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://docs.expo.dev/)
  [![React Native](https://img.shields.io/badge/React%20Native-0.88.1-20232A?logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![React](https://img.shields.io/badge/React-19.3.0-20232A?logo=react&logoColor=white)](https://react.dev/)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
  [![Status](https://img.shields.io/badge/Status-em%20desenvolvimento-FBBC05)](#status-do-projeto)

  [Projeto principal](../README.md) · [Figma](https://www.figma.com/design/YklZ8NiIhgwh6Qd1facwef/Projeto-Integrador) · [Trello](https://trello.com/b/2Vb50RDD/lumio)
</div>

---

## Início rápido — como iniciar o projeto mobile

Abra o terminal do VS Code na **raiz do repositório PI-GRUPO2** e execute os comandos abaixo, um de cada vez:

```bash
cd mobile
npm install
npx expo start
```

Se o terminal já estiver dentro da pasta `mobile`, não execute `cd mobile` novamente.

Com o servidor Expo iniciado:

- **Android Studio:** abra o Device Manager, inicie o emulador e pressione `a` no terminal do Expo.
- **Celular Android:** abra o Expo Go compatível com o SDK do projeto e escaneie o QR Code. O celular e o computador devem estar na mesma rede.
- **iOS:** pressione `i` para abrir o simulador em um Mac com Xcode configurado.

Também é possível iniciar diretamente no Android com `npm run android`, após instalar as dependências e configurar o dispositivo.

Para reiniciar limpando o cache:

```bash
npx expo start --clear
```

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

Nesta etapa, não é necessário iniciar o back-end nem configurar o MySQL: as telas mobile utilizam validação local.

Para clonar o repositório do zero e conferir os pré-requisitos, veja [Como executar](#como-executar).

---

## Sobre o projeto

O Lumio é um Projeto Integrador do curso Técnico em Informática para Internet do Senac, voltado à organização e ao acompanhamento do transporte escolar. A proposta é conectar responsáveis, motoristas, auxiliares e administradores, facilitando a gestão das viagens e a comunicação entre os envolvidos.

Esta pasta contém a versão mobile do projeto. Nesta etapa, o aplicativo implementa as interfaces de login e cadastro, com navegação local, validação de formulários e componentes reutilizáveis.

## Funcionalidades implementadas

| Funcionalidade | Descrição |
| --- | --- |
| Login | Campos de e-mail e senha, com verificação de preenchimento. |
| Cadastro | Nome, e-mail e senha, com validação local. |
| Navegação | Alternância entre login e cadastro por estado e callbacks. |
| Feedback | Mensagens de erro e sucesso com `Alert.alert`. |
| Identidade visual | Logo, imagem de fundo e paleta de cores centralizada. |
| Componentização | Botões e campos de entrada reutilizáveis. |
| Teclado | `KeyboardAvoidingView` e `ScrollView` para acomodar os formulários. |

> [!IMPORTANT]
> Nesta versão, login e cadastro são simulações no front-end. Não há envio dos dados à API, armazenamento em banco ou autenticação real. Os alertas de sucesso indicam apenas a conclusão das validações locais.

## Tecnologias utilizadas

| Tecnologia | Versão / finalidade |
| --- | --- |
| Expo | ~58.1.1 — ambiente de desenvolvimento |
| React Native | 0.88.1 — interfaces mobile |
| React | 19.3.0 — componentes e gerenciamento de estado |
| JavaScript | Linguagem de programação |
| Expo Status Bar | Controle da barra de status |
| Expo Font | Suporte a fontes personalizadas |

O pacote `@expo-google-fonts/nunito` está declarado nas dependências, mas a fonte ainda não é carregada explicitamente pelas telas atuais.

## Como executar

### Pré-requisitos

- Git e Node.js LTS compatível com o Expo SDK 58, com npm.
- Expo Go compatível com o SDK do projeto, em um celular, ou Android Studio com um dispositivo virtual configurado.
- Para o simulador iOS, macOS e Xcode.

### 1. Clone o repositório

```bash
git clone https://github.com/TIPI02-PI/PI-GRUPO2.git
cd PI-GRUPO2/mobile
```

Caso já tenha clonado o repositório, basta entrar na pasta `mobile`.

### 2. Instale as dependências

```bash
npm ci
```

O comando utiliza o `package-lock.json` existente. Para atualizar as dependências intencionalmente, utilize `npm install`.

### 3. Inicie o Expo

```bash
npx expo start
```

O comando `npm start` é equivalente, pois o script `start` executa `expo start`.

- **Celular Android:** escaneie o QR Code com o Expo Go. Mantenha o computador e o celular na mesma rede.
- **Emulador Android:** inicie um dispositivo virtual no Android Studio e pressione `a` no terminal do Expo.
- **Simulador iOS:** em um Mac configurado, pressione `i`.

### Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento. |
| `npm run android` | Inicia o Expo com destino ao Android. |
| `npm run ios` | Inicia o Expo com destino ao iOS. |
| `npm run web` | Solicita execução web; pode exigir dependências adicionais. |
| `npx expo start --clear` | Reinicia o servidor limpando o cache. |
| `npx expo-doctor` | Verifica configuração e compatibilidade das dependências. |

> [!NOTE]
> O `app.json` referencia `icon.png`, `android-icon-foreground.png`, `android-icon-background.png`, `android-icon-monochrome.png` e `favicon.png`, ausentes da pasta `assets/` na versão analisada. Caso a execução ou geração de build acuse erros nesses arquivos, adicione os recursos ou corrija suas referências. Evite usar `npm audit fix --force` indiscriminadamente, pois pode alterar as versões do Expo e do React Native.

## Estrutura de pastas

```text
mobile/
├── assets/
│   ├── background.png       # Imagem de fundo
│   └── lumio.png            # Logo do projeto
├── components/
│   ├── button.js            # Botão reutilizável
│   └── input.js             # Campo de entrada reutilizável
├── constants/
│   └── color.js             # Paleta de cores
├── screens/
│   ├── CadastroScreen.js    # Tela de cadastro
│   └── LoginScreen.js       # Tela de login
├── App.js                   # Layout geral e controle das telas
├── app.json                 # Configuração do Expo
├── index.js                 # Ponto de entrada
├── package.json             # Dependências e scripts
├── package-lock.json        # Versões resolvidas das dependências
└── README.md
```

## Como o aplicativo funciona

O arquivo [`index.js`](./index.js) registra o componente principal `App` com a função `registerRootComponent` do Expo. O [`App.js`](./App.js) controla a tela atual com o hook `useState`, cujo valor inicial é `login`. A troca de tela acontece por meio das props `onGoToRegister` e `onGoToLogin`, sem biblioteca de navegação nesta versão.

```mermaid
flowchart TD
    A[Inicialização] --> B[Tela de Login]
    B -->|Criar uma conta| C[Tela de Cadastro]
    C -->|Já possui uma conta| B
    B -->|Entrar| D{Campos preenchidos?}
    D -->|Não| E[Alerta de erro]
    D -->|Sim| F[Alerta de sucesso local]
    C -->|Cadastrar| G{Dados válidos?}
    G -->|Não| H[Alerta de erro]
    G -->|Sim| I[Alerta de sucesso local]
```

### Login

O arquivo [`LoginScreen.js`](./screens/LoginScreen.js) mantém o e-mail e a senha em estados independentes. A função `handleLogin` verifica se ambos os campos estão preenchidos, ignorando espaços nas extremidades para essa verificação. O campo de senha usa `secureTextEntry` para ocultar os caracteres digitados.

### Cadastro

O arquivo [`CadastroScreen.js`](./screens/CadastroScreen.js) mantém nome, e-mail e senha em estados locais. A função `handleRegister` aplica as seguintes regras:

- Nome obrigatório, com pelo menos dois caracteres após remover espaços nas extremidades.
- E-mail obrigatório, normalizado em letras minúsculas e validado por expressão regular.
- Senha obrigatória, com pelo menos seis caracteres.

Após a validação, o aplicativo exibe um alerta de sucesso. Na versão atual, não há criação real de conta nem redirecionamento automático ao login. O usuário pode retornar pelo link disponível na tela.

## Componentes reutilizáveis

### Button

Arquivo: [`components/button.js`](./components/button.js).

| Prop | Finalidade |
| --- | --- |
| `title` | Texto exibido no botão. |
| `onPress` | Função chamada ao pressionar. |
| `variant` | Aparência `primary` (padrão) ou `link`. |

```jsx
<Button title="Entrar" onPress={handleLogin} />

<Button
  title="Crie uma agora."
  variant="link"
  onPress={onGoToRegister}
/>
```

### Input

Arquivo: [`components/input.js`](./components/input.js).

A prop `Label` define o rótulo do campo. As demais propriedades são repassadas ao `TextInput` por `...rest`, permitindo a reutilização para diferentes tipos de informação.

```jsx
<Input
  Label="Email:"
  placeholder="nome@exemplo.com"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  autoCapitalize="none"
/>
```

## Identidade visual

A paleta está centralizada no arquivo [`constants/color.js`](./constants/color.js).

| Cor | Hexadecimal | Uso |
| --- | --- | --- |
| Amarelo Lumio | `#FBBC05` | Botões principais |
| Azul-marinho | `#1A2B4C` | Textos e bordas |
| Azul dos títulos | `#0A2651` | Títulos |
| Azul-claro | `#DCE4EF` | Fundo |
| Branco | `#FFFFFF` | Superfícies dos campos |
| Cinza azulado | `#64748B` | Textos de apoio |

## Roteiro de testes manuais

| Teste | Resultado esperado |
| --- | --- |
| Entrar com campos vazios | Alerta de erro. |
| Entrar com e-mail e senha preenchidos | Alerta de sucesso local. |
| Cadastrar com nome de um caractere | Alerta de erro. |
| Cadastrar com e-mail inválido | Alerta de erro. |
| Cadastrar com senha de menos de seis caracteres | Alerta de erro. |
| Cadastrar com todos os campos válidos | Alerta de sucesso local. |
| Usar os links entre login e cadastro | Alternância correta entre as telas. |
| Tocar em um campo de texto | Teclado disponível e formulário navegável. |

Este roteiro descreve comportamentos esperados pelo código; não representa testes já executados.

## Status do projeto

- [x] Interface de login.
- [x] Interface de cadastro.
- [x] Validações locais dos formulários.
- [x] Componentes reutilizáveis e paleta centralizada.
- [x] Alternância entre login e cadastro.
- [ ] Retorno automático ao login após cadastro bem-sucedido.
- [ ] Integração com a API e autenticação real.
- [ ] Recuperação de senha e gerenciamento de sessão.
- [ ] Telas funcionais dos perfis de usuário.
- [ ] Acompanhamento de rotas, viagens e notificações.
- [ ] Revisão dos ícones de configuração do Expo.

As etapas futuras representam a evolução proposta para o mobile, e não funcionalidades já disponíveis.

## Documentação complementar

- [README principal](../README.md)
- [Documentação da API](../docs/api.md)
- [Regras de negócio](../docs/regras.md)
- [Protótipos e telas](../docs/figma/telas.md)

---

<div align="center">
  <strong>Lumio</strong><br>
  <sub>Projeto Integrador · Senac · Turma TIPI02 · Grupo 2</sub>
</div>
