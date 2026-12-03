import { Alert } from "react-native";
import Button from "../components/button.js";
import Input from "../components/input.js";
import { colors } from "../constants/color.js";
import { View, StyleSheet, Text } from "react-native";
import { useState } from "react";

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
      style={{
        flex: 1,
        backgroundColor: colors.background,
        width: "100%",
        maxWidth: 420,
        justifyContent: "center",
      }}
    >
      <Text style={styles.title}>Login</Text>
      <View style={styles.card}>
        <Input
          Label="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        ></Input>

        <Input
          Label="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        ></Input>

        <Button title="Entrar" onPress={handleLogin} />
      </View>
      <Button title="Não tem uma conta? Cadastre-se" variant="link" onPress={onGoToRegister} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.loginTitle,
    fontSize: 36,
    fontWeight: "700",
    letterSpacing: -1,
    textAlign: "center",
    marginBottom: 28,
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.loginButtonBorder,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 18,
    elevation: 6,
  },
});
