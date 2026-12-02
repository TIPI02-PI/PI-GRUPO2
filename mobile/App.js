import { useEffect, useRef, useState } from "react";
import { BackHandler, ImageBackground, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StatusBar as NativeStatusBar, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import LoginScreen from "./src/screens/LoginScreen";
import CadastroScreen from "./src/screens/CadastroScreen";
import RecoveryScreen from "./src/screens/RecoveryScreen";
import Button from "./src/components/button";
import { Heading, s } from "./src/components/AuthLayout";
import { colors } from "./src/constants/colors";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const scroll = useRef(null);
  const [loaded, fontError] = useFonts({
    Nunito: require("@expo-google-fonts/nunito/400Regular/Nunito_400Regular.ttf"),
    NunitoBold: require("@expo-google-fonts/nunito/700Bold/Nunito_700Bold.ttf"),
  });

  function login(address = "") {
    setEmail(address);
    setScreen("login");
  }
  function back() {
    if (screen === "cadastro" && step > 1) setStep(step - 1);
    else login(screen === "recuperar" ? email : "");
  }
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (screen === "login") return false;
      back();
      return true;
    });
    return () => sub.remove();
  }, [screen, step, email]);
  useEffect(() => {
    Keyboard.dismiss();
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [screen, step]);

  if (!loaded && !fontError) return null;
  return (
    <ImageBackground source={require("./assets/background.png")} resizeMode="stretch" style={styles.screen}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
          <View style={styles.body}>
            {screen === "login" && <LoginScreen initialEmail={email}
              register={() => { setStep(1); setScreen("cadastro"); }}
              forgot={address => { setEmail(address); setScreen("recuperar"); }}
              enter={address => { setEmail(address); setScreen("home"); }} />}
            {screen === "cadastro" && <CadastroScreen step={step} setStep={setStep} back={back} login={login} />}
            {screen === "recuperar" && <RecoveryScreen initialEmail={email} login={login} />}
            {screen === "home" && <View>
              <Heading logo title="Olá, tudo bem?" subtitle={"Você entrou no Lumio com " + email + "."} />
              <View style={s.actions}><Button title="Sair" onPress={() => login()} /></View>
            </View>}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  fill: { flex: 1 },
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, alignItems: "center", paddingTop: (NativeStatusBar.currentHeight || 20) + 8, paddingBottom: 40 },
  body: { flexGrow: 1, width: "80%", maxWidth: 420 },
});
