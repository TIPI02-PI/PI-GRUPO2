import { Alert } from "react-native";
import Button from "../components/button.js";
import Input from "../components/input.js";
import { colors } from "../constants/color.js";
import { View, StyleSheet, Text } from "react-native";
import { useState } from "react";

export default function LoginScreen() {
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
        padding: 20,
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
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 24,
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
  },
});
