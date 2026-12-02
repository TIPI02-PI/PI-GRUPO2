import { StatusBar } from 'expo-status-bar';
import { colors } from './constants/color';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import LoginScreen from './screens/LoginScreen';

export default function App() {

  return (
    <KeyboardAvoidingView style={styles.screen}
    behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps='handled'>
        <LoginScreen />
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
    justifyContent: 'center', // centraliza o formulário na altura da tela
    padding: 20,
    paddingTop: 64, // espaço para a barra de status
    paddingBottom: 40,
  },
});