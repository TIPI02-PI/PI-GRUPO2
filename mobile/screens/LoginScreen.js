import { Alert } from "react-native";
import Button from "../components/button.js";
import Input from "../components/input.js";
import { colors } from "../constants/color.js";
import { View, StyleSheet, Text } from "react-native";
import { useState } from "react";
import { Image } from "react-native";

export default function LoginScreen({ onGoToRegister }) {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");

   function handleLogin() {
    if(!email.trim() || !password.trim()){
        Alert.alert("Erro", "Por favor, preencha todos os campos.");
        return;
    }
    Alert.alert("Sucesso", "Login realizado com sucesso!");
   }

  return (
    <View
      style={styles.screen}
    >
      <Image
  source={require("../assets/lumio.png")}
  style={styles.logo}
  resizeMode="contain"
/>
      <View>
        <Text style={styles.title}>Bem-Vindo</Text>
        <Text style={styles.subtitle}>Acesse sua conta com e-mail e senha</Text>
      </View>
      <View style={styles.card}>
        <Input
          Label="Email:"
          placeholder="nome@exemplo.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        ></Input>

        <Input
          Label="Senha:"
          placeholder="Sua senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        ></Input>
      </View>
      <View style={styles.actions}>
        <Button title="Entrar" onPress={handleLogin} />
        <View style={styles.footer}>
          <Text style={styles.hint}>Não possui uma conta?</Text>
          <Button title="Crie uma agora." variant="link" onPress={onGoToRegister} />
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
}
});