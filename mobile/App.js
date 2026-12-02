import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { colors } from "./constants/color";

import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";

import LoginScreen from "./screens/LoginScreen";
import CadastroScreen from "./screens/CadastroScreen";

export default function App() {
  const [screen, setScreen] = useState("login");

  return (
    <ImageBackground
      source={require("./assets/background.png")}
      style={styles.background}
      resizeMode="stretch"
    >
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {screen === "login" ? (
            <LoginScreen
              onGoToRegister={() => setScreen("cadastro")}
            />
          ) : (
            <CadastroScreen
              onGoToLogin={() => setScreen("login")}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.background,
  },

  screen: {
    flex: 1,
  },

  scroll: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 36,
  },
});