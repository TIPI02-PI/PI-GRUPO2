import { Image, Pressable, StyleSheet, Text } from "react-native";
import { authColors as colors } from "../constants/colors";

export default function Button({ title, onPress, variant = "primary", accessibilityLabel }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel || title}
      onPress={onPress} style={({ pressed }) => [s.base, s[variant], pressed && s.pressed]}>
      {variant === "google" && <Image accessible={false} source={require("../../assets/google.png")} style={s.icon} />}
      <Text style={[s.text, variant === "link" && s.linkText]}>{title}</Text>
    </Pressable>
  );
}
const s = StyleSheet.create({
  base: { minHeight: 48, justifyContent: "center", alignItems: "center", flexDirection: "row", gap: 10 },
  primary: { backgroundColor: colors.loginButton, borderRadius: 9, borderWidth: 1, borderColor: colors.loginButtonBorder },
  google: { backgroundColor: colors.surfaceLight, borderRadius: 8, borderWidth: 1, borderColor: colors.loginButtonBorder },
  text: { color: colors.text, fontSize: 16, fontFamily: "NunitoBold" },
  linkText: { fontSize: 14 },
  icon: { width: 20, height: 20 },
  pressed: { opacity: 0.7 },
});
