import { View, StyleSheet, Text } from "react-native";
import { useState } from "react";
import { colors } from "../constants/color";
import Button from "../components/button";
import Input from "../components/input";

export default function CadastroScreen({ onGoToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleRegister() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }
    Alert.alert("Sucesso", "Cadastro realizado com sucesso!");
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
      <Text style={styles.title}>Cadastro</Text>
      <View style={styles.card}>
        <Input Label="Nome" value={name} onChangeText={setName}></Input>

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

        <Button title="Cadastrar" onPress={handleRegister} />
      </View>
      <Button title="Já tenho uma conta" variant="link" onPress={onGoToLogin} />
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
