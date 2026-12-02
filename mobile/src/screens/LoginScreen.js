import { useState } from "react";
import { Alert, View } from "react-native";
import Button from "../components/button";
import Input from "../components/input";
import { Divider, Footer, Heading, s } from "../components/AuthLayout";
import { validateEmail, validatePassword } from "../constants/validation";

export function explainGoogle() {
  Alert.alert(
    "Conta Google",
    "Nesta atividade, use o formulário de e-mail e senha. A conexão com o Google depende do servidor.",
  );
}

export default function LoginScreen({ initialEmail, register, forgot, enter }) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  function submit() {
    setSubmitted(true);
    if (!validateEmail(email) && !validatePassword(password))
      enter(email.trim());
  }
  return (
    <View style={{ flexGrow: 1, justifyContent: "space-between" }}>
      <Heading
        logo
        title="Bem-Vindo"
        subtitle="Acesse sua conta com e-mail e senha"
      />
      <View style={s.fields}>
        <Input
          label="Email:"
          placeholder="nome@exemplo.com"
          keyboardType="email-address"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
          error={submitted && validateEmail(email)}
        />
        <Input
          label="Senha:"
          placeholder="Sua senha"
          secureTextEntry
          autoComplete="current-password"
          value={password}
          onChangeText={setPassword}
          error={submitted && validatePassword(password)}
          onSubmitEditing={submit}
        />
        <Button
          title="Esqueci minha senha"
          variant="link"
          onPress={() => forgot(email)}
        />
      </View>
      <View>
        <View style={s.actions}>
          <Button title="Entrar" onPress={submit} />
          <Divider />
          <Button
            title="Continue com Google"
            variant="google"
            onPress={explainGoogle}
          />
        </View>
        <Footer
          prompt="Não possui uma conta?"
          title="Crie uma agora."
          onPress={register}
        />
      </View>
    </View>
  );
}
