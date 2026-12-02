import { useState } from "react";
import {
  Alert,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "../components/button";
import Input from "../components/input";
import { Divider, Footer, Heading, s } from "../components/AuthLayout";
import { checkStep } from "../constants/validation";
import { colors } from "../constants/colors";
import { explainGoogle } from "./LoginScreen";

const subtitles = [
  "Preencha seus dados para criar sua conta",
  "Informe seu endereço",
  "Crie a sua senha",
];

export default function CadastroScreen({ step, setStep, back, login }) {
  const [data, setData] = useState({ perfil: "Responsável" });
  const [checked, setChecked] = useState(0);
  const errors = checked === step ? checkStep(step, data) : {};
  function field(key, label, placeholder, props = {}) {
    return (
      <Input
        label={label}
        placeholder={placeholder}
        value={data[key] || ""}
        error={errors[key]}
        onChangeText={(value) => setData((old) => ({ ...old, [key]: value }))}
        {...props}
      />
    );
  }
  function submit() {
    Keyboard.dismiss();
    setChecked(step);
    if (Object.keys(checkStep(step, data)).length) return;
    if (step < 3) {
      setStep(step + 1);
    } else {
      Alert.alert(
        "Cadastro concluído!",
        "Seus dados foram validados. Volte ao login para entrar no Lumio.",
        [{ text: "Ir para o login", onPress: () => login(data.email.trim()) }],
        { cancelable: false },
      );
    }
  }
  return (
    <View>
      <Heading
        step={step}
        back={back}
        title="Cadastre-se"
        subtitle={subtitles[step - 1]}
      />
      <View key={step} style={s.fields}>
        {step === 1 && (
          <>
            {field("nome", "Nome:", "Seu nome completo", {
              autoComplete: "name",
              autoCapitalize: "words",
            })}
            {field("email", "Email:", "nome@exemplo.com", {
              keyboardType: "email-address",
              autoCapitalize: "none",
              autoCorrect: false,
              autoComplete: "email",
            })}
            {field("cpf", "CPF:", "000.000.000-00", {
              keyboardType: "number-pad",
              maxLength: 14,
            })}
            <Divider />
            {field("cnpj", "CNPJ:", "00.000.000/0000-00", {
              autoCapitalize: "characters",
              maxLength: 18,
            })}
            <Text style={st.label}>Quero me cadastrar como:</Text>
            <View style={st.row}>
              {["Responsável", "Motorista"].map((perfil) => (
                <Pressable
                  key={perfil}
                  accessibilityRole="radio"
                  accessibilityLabel={perfil}
                  accessibilityState={{ checked: data.perfil === perfil }}
                  style={[st.option, data.perfil === perfil && st.active]}
                  onPress={() => setData((old) => ({ ...old, perfil }))}
                >
                  <Text style={st.choice}>{perfil}</Text>
                </Pressable>
              ))}
            </View>
          </>
        )}
        {step === 2 && (
          <>
            {field("cep", "CEP:", "00000-000", {
              keyboardType: "number-pad",
              maxLength: 9,
            })}
            {field("rua", "Logradouro:", "Rua ou Avenida")}
            <View style={st.row}>
              <View style={st.short}>{field("numero", "Número:", "123")}</View>
              <View style={st.long}>
                {field("complemento", "Complemento", "Apto, bloco… (opcional)")}
              </View>
            </View>
            {field("bairro", "Bairro:", "Seu bairro")}
            <View style={st.row}>
              <View style={st.long}>
                {field("cidade", "Cidade:", "Sua cidade")}
              </View>
              <View style={st.short}>
                {field("estado", "Estado:", "SP", {
                  maxLength: 2,
                  autoCapitalize: "characters",
                  autoCorrect: false,
                })}
              </View>
            </View>
          </>
        )}
        {step === 3 && (
          <>
            {field("senha", "Senha:", "Pelo menos 8 caracteres", {
              secureTextEntry: true,
              autoComplete: "new-password",
            })}
            {field("confirmacao", "Confirmar:", "Coloque a mesma senha", {
              secureTextEntry: true,
              autoComplete: "new-password",
            })}
          </>
        )}
      </View>
      <View style={s.actions}>
        <Button
          title={step === 1 ? "Cadastrar" : "Confirmar"}
          onPress={submit}
        />
        {step === 1 && (
          <>
            <Divider />
            <Button
              variant="google"
              title="Continue com Google"
              onPress={explainGoogle}
            />
          </>
        )}
      </View>
      <Footer
        prompt="Já possui uma conta?"
        title="Logue agora."
        onPress={() => login()}
      />
    </View>
  );
}

const st = StyleSheet.create({
  row: { flexDirection: "row", gap: 8 },
  short: { flex: 1 },
  long: { flex: 2 },
  label: { fontFamily: "NunitoBold", color: colors.text, fontSize: 16 },
  option: {
    flex: 1,
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.text,
    backgroundColor: colors.surfaceLight,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 9,
  },
  active: { backgroundColor: colors.loginButton },
  choice: { color: colors.text, fontFamily: "NunitoBold", fontSize: 15 },
});
