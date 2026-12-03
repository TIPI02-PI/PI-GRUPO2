import { Alert, View, StyleSheet, Text, Image } from "react-native";
import { useState } from "react";
import { colors } from "../constants/color";
import Button from "../components/button";
import Input from "../components/input";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD_LENGTH = 6;

export default function CadastroScreen({ onGoToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleRegister() {
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      Alert.alert("Erro", "Por favor, informe seu nome.");
      return;
    }

    if (trimmedName.length < 2) {
      Alert.alert("Erro", "O nome deve ter pelo menos 2 caracteres.");
      return;
    }

    if (!normalizedEmail) {
      Alert.alert("Erro", "Por favor, informe seu e-mail.");
      return;
    }

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      Alert.alert("Erro", "Por favor, insira um e-mail válido.");
      return;
    }

    if (!password) {
      Alert.alert("Erro", "Por favor, crie uma senha.");
      return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      Alert.alert(
        "Erro",
        `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
      );
      return;
    }

    Alert.alert("Sucesso", "Cadastro realizado com sucesso!");
  }

  return (
    <View style={styles.screen}>
      <Image
        source={require("../assets/lumio.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <View>
        <Text style={styles.title}>Cadastre-se</Text>
        <Text style={styles.subtitle}>Preencha seus dados para criar sua conta</Text>
      </View>
      <View style={styles.card}>
        <Input
          Label="Nome:"
          placeholder="Seu nome completo"
          value={name}
          onChangeText={setName}
        />

        <Input
          Label="Email:"
          placeholder="nome@exemplo.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Input
          Label="Senha:"
          placeholder="Crie uma senha segura"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />
      </View>
      <View style={styles.actions}>
        <Button title="Cadastrar" onPress={handleRegister} />
        <View style={styles.footer}>
          <Text style={styles.hint}>Já possui uma conta?</Text>
          <Button title="Logue agora." variant="link" onPress={onGoToLogin} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    justifyContent: "space-between",
    paddingTop: 10,
    paddingBottom: 20,
  },
  title: {
    color: colors.loginTitle,
    fontSize: 48,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    color: colors.text,
    fontSize: 19,
    textAlign: "center",
  },
  card: {
    width: "100%",
    maxWidth: 330,
    alignSelf: "center",
    gap: 12,
    marginVertical: 24,
  },
  actions: {
    width: "100%",
    alignItems: "center",
    gap: 30,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
  },
  hint: {
    color: colors.loginHint,
    fontSize: 17,
  },
  logo: {
    width: 160,
    height: 95,
    alignSelf: "center",
    marginBottom: 20,
  },
});