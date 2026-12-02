import { useState } from "react";
import { Alert, View } from "react-native";
import { Heading, s } from "../components/AuthLayout";
import Button from "../components/button";
import Input from "../components/input";
import { validateEmail } from "../constants/validation";

export default function RecoveryScreen({ initialEmail, login }) {
  const [email, setEmail] = useState(initialEmail);
  const [submitted, setSubmitted] = useState(false);
  function submit() {
    setSubmitted(true);
    if (validateEmail(email)) return;
    Alert.alert(
      "E-mail validado",
      "Recuperação simulada para a atividade. Nenhum e-mail foi enviado.",
      [{ text: "Voltar ao login", onPress: () => login(email.trim()) }],
      { cancelable: false },
    );
  }
  return (
    <View>
      <Heading
        title="Recuperar senha"
        subtitle="Informe o e-mail da sua conta Lumio."
        back={() => login(email)}
      />
      <Input
        label="E-mail"
        value={email}
        onChangeText={setEmail}
        placeholder="nome@exemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        error={submitted && validateEmail(email)}
      />
      <View style={s.actions}>
        <Button title="Validar e-mail" onPress={submit} />
      </View>
    </View>
  );
}
