import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { colors } from './constants/color';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet
} from 'react-native';

import LoginScreen from './screens/LoginScreen';
import CadastroScreen from './screens/CadastroScreen';

export default function App() {
  const [screen, setScreen] = useState('login');

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="auto" />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {screen === 'login' ? (
          <LoginScreen
            onGoToRegister={() => setScreen('cadastro')}
          />
        ) : (
          <CadastroScreen
            onGoToLogin={() => setScreen('login')}
          />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    alignItems: 'center',
    paddingTop: 56,
    paddingBottom: 36,
  },
});