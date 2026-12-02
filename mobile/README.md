# Lumio Mobile

Aplicativo mobile desenvolvido em React Native com Expo para o Lumio. Esta versão apresenta o fluxo de acesso e cadastro dos perfis de responsável e motorista, com validação local dos formulários e componentes reutilizáveis.

## Tecnologias

- JavaScript e JSX
- React e React Native
- Expo
- StyleSheet e fonte Nunito

## Como executar

É necessário ter Node.js e npm instalados. Para testar em um dispositivo, utilize uma versão do Expo Go compatível com o SDK do projeto ou um ambiente de emulação configurado.

Dentro da pasta `mobile`, execute:

```bash
npm ci
npm start
```

Escaneie o QR Code apresentado pelo Expo com um dispositivo compatível. Para abrir no emulador Android, execute `npm run android`. O projeto também declara os comandos `npm run ios` e `npm run web`; a execução web pode exigir dependências adicionais, e o simulador iOS requer macOS.

## Estrutura do projeto

```text
mobile/
├── App.js
├── index.js
├── app.json
├── package.json
├── assets/
└── src/
    ├── components/
    │   ├── AuthLayout.js
    │   ├── button.js
    │   └── input.js
    ├── constants/
    │   ├── colors.js
    │   └── validation.js
    └── screens/
        ├── CadastroScreen.js
        ├── LoginScreen.js
        └── RecoveryScreen.js
```

| Arquivo | Responsabilidade |
| --- | --- |
| `index.js` | Inicialização do aplicativo. |
| `App.js` | Controle de navegação, etapas, teclado, rolagem e carregamento das fontes. |
| `AuthLayout.js` | Cabeçalhos, separadores, rodapés e estilos compartilhados. |
| `button.js` | Botões reutilizáveis com variantes de aparência. |
| `input.js` | Campos de formulário, mensagens de erro e visibilidade da senha. |
| `colors.js` | Paleta de cores centralizada. |
| `validation.js` | Regras de validação dos formulários. |
| `LoginScreen.js` | Entrada com e-mail e senha e acesso aos demais fluxos. |
| `CadastroScreen.js` | Cadastro dividido em três etapas. |
| `RecoveryScreen.js` | Simulação de recuperação de senha. |

## Como funciona o aplicativo

### Navegação

O `App.js` utiliza `useState` para armazenar a tela atual (`screen`), a etapa do cadastro (`step`) e o e-mail compartilhado (`email`). A renderização condicional determina qual tela será exibida, sem utilizar uma biblioteca de navegação.

```text
Login
├── Entrar → Validação local → Tela de boas-vindas → Sair → Login
├── Criar conta → Dados pessoais → Endereço → Senha → Login
└── Esqueci minha senha → Validar e-mail → Login
```

O `useEffect` controla o botão de voltar do Android e fecha o teclado quando a tela ou etapa muda. A referência `useRef` permite retornar a rolagem ao topo.

### Login

O usuário informa o e-mail e a senha. A função `submit()` verifica o formato do e-mail e se a senha possui pelo menos oito caracteres após remover espaços das extremidades para a contagem. Se os dados forem válidos, o aplicativo exibe uma tela de boas-vindas com o e-mail informado. Caso contrário, apresenta mensagens de erro nos campos.

### Cadastro

O cadastro utiliza um objeto `data`, gerenciado pelo `useState`, para manter os dados durante as três etapas:

1. **Dados pessoais:** nome, e-mail, CPF ou CNPJ e seleção do perfil (responsável ou motorista).
2. **Endereço:** CEP, logradouro, número, complemento opcional, bairro, cidade e UF.
3. **Senha:** senha com pelo menos oito caracteres e confirmação idêntica.

A função `field()` reutiliza o componente `Input` e atualiza dinamicamente cada propriedade do objeto:

```jsx
onChangeText={value => setData(old => ({ ...old, [key]: value }))}
```

O operador spread (`...old`) preserva as informações anteriores. A função `checkStep()` retorna um objeto de erros. Se houver erros, `submit()` impede o avanço; caso contrário, avança a etapa ou apresenta o alerta de conclusão e retorna ao login com o e-mail preenchido.

### Recuperação de senha

A tela valida o formato do e-mail e exibe um alerta informando que a recuperação é simulada. Nenhum e-mail é enviado.

### Componentes reutilizáveis

Os componentes recebem informações por meio de props. O `Button` recebe o texto, a ação e a variante visual; o `Input` recebe o valor, a função de atualização e a mensagem de erro. O `AuthLayout` mantém o padrão visual entre as telas. Essa divisão reduz a duplicação de código e facilita a manutenção.

## Regras de validação

| Campo | Regra |
| --- | --- |
| Nome | Não pode estar vazio. |
| E-mail | Deve corresponder ao formato definido pela expressão regular. |
| CPF | 11 dígitos, desconsiderando a pontuação e espaços. |
| CNPJ | 14 caracteres: os 12 primeiros alfanuméricos e os dois últimos numéricos, desconsiderando a pontuação e espaços. |
| CPF/CNPJ | Pelo menos um deve ser informado; se ambos forem preenchidos, ambos são verificados. |
| CEP | Oito dígitos, com hífen opcional. |
| Endereço | Rua, número, bairro e cidade obrigatórios. |
| UF | Deve estar na lista de unidades federativas brasileiras. |
| Senha | Mínimo de oito caracteres após `trim()` para a contagem. |
| Confirmação | Deve ser igual à senha original. |

As validações de CPF e CNPJ verificam apenas o formato, não os dígitos verificadores. A validação do e-mail não verifica sua existência.

## Roteiro de demonstração

1. Abra o aplicativo e tente entrar com os campos vazios para observar os erros.
2. Acesse o cadastro, selecione um perfil e preencha as três etapas com dados fictícios.
3. Confirme o cadastro e observe o retorno ao login com o e-mail preenchido.
4. Informe uma senha de exemplo com oito ou mais caracteres e entre na tela de boas-vindas.
5. Saia e teste a recuperação de senha e o botão Google, observando os alertas de simulação.

## Limitações da versão atual

- Não existe integração com backend ou banco de dados neste pacote.
- O login valida formatos, mas não autentica credenciais reais.
- O cadastro não armazena contas permanentemente.
- O botão Google apenas exibe um alerta.
- A recuperação de senha não envia mensagens nem gera tokens.
- A seleção de perfil ainda não direciona para telas específicas de responsável ou motorista.

## Próximas etapas sugeridas

Integrar uma API de autenticação, implementar validação no servidor, armazenamento seguro de senhas no backend, gerenciamento de sessões, recuperação real de senha e telas específicas para cada perfil.

---

Documentação baseada no código-fonte desta versão. Os comandos de execução e o comportamento descrito não foram testados em um dispositivo nesta revisão.
