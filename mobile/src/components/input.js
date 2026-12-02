import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { authColors as colors } from "../constants/colors";

export default function Input({ label, error, secureTextEntry = false, ...props }) {
  const [visible, setVisible] = useState(false);
  const toggle = visible ? "Ocultar" : "Mostrar";
  return (
    <View>
      <Text style={s.label}>{label}</Text>
      <View style={[s.box, error && s.invalid]}>
        <TextInput {...props} style={s.input} accessibilityLabel={label}
          placeholderTextColor={colors.muted} secureTextEntry={secureTextEntry && !visible} />
        {secureTextEntry && (
          <Pressable accessibilityRole="button" accessibilityLabel={toggle + " " + label}
            onPress={() => setVisible(!visible)} style={s.toggle}>
            {visible ? <Text style={s.hide}>Ocultar</Text> :
              <Image source={require("../../assets/eye.png")} style={s.icon} resizeMode="contain" />}
          </Pressable>
        )}
      </View>
      {!!error && <Text accessibilityLiveRegion="polite" style={s.error}>{error}</Text>}
    </View>
  );
}
const s = StyleSheet.create({
  label: { fontFamily: "NunitoBold", fontSize: 20, color: colors.text, marginBottom: 5 },
  box: { borderWidth: 1, borderColor: colors.text, backgroundColor: colors.surfaceLight,
    borderRadius: 9, flexDirection: "row", alignItems: "center" },
  input: { flex: 1, minWidth: 0, minHeight: 48, paddingHorizontal: 10, fontFamily: "Nunito", fontSize: 15, color: colors.text },
  invalid: { borderColor: colors.error },
  error: { marginTop: 3, color: colors.error, fontFamily: "NunitoBold", fontSize: 13 },
  toggle: { minWidth: 48, minHeight: 48, alignItems: "center", justifyContent: "center" },
  hide: { color: colors.text, fontSize: 13 },
  icon: { width: 22, height: 15 },
});
