import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { authColors as colors } from "../constants/colors";
import Button from "./button";

export function Heading({ title, subtitle, step, back, logo }) {
  return (
    <View style={s.heading}>
      <View style={s.top}>
        {back && (
          <Pressable
            onPress={back}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            style={s.back}
          >
            <Text style={s.arrow}>‹</Text>
          </Pressable>
        )}
        {logo && (
          <Image
            source={require("../../assets/lumio.png")}
            accessibilityLabel="Lumio"
            resizeMode="contain"
            style={s.logo}
          />
        )}
        {!!step && <Text style={s.subtitle}>Passo {step}/3</Text>}
      </View>
      <Text accessibilityRole="header" style={s.title}>
        {title}
      </Text>
      <Text style={s.subtitle}>{subtitle}</Text>
    </View>
  );
}
export function Footer({ prompt, title, onPress }) {
  return (
    <View style={s.footer}>
      <Text style={s.prompt}>{prompt}</Text>
      <Button variant="link" title={title} onPress={onPress} />
    </View>
  );
}
export function Divider() {
  return (
    <View style={s.divider}>
      <View style={s.line} />
      <Text style={s.or}>ou</Text>
      <View style={s.line} />
    </View>
  );
}
export const s = StyleSheet.create({
  heading: { alignItems: "center", gap: 4, paddingBottom: 20 },
  top: {
    width: "100%",
    minHeight: 55,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  logo: { width: 94, height: 55 },
  back: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 48,
    height: 48,
    justifyContent: "center",
  },
  arrow: { fontSize: 34, color: colors.loginButtonBorder },
  title: {
    fontFamily: "NunitoBold",
    fontSize: 40,
    color: colors.loginTitle,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "Nunito",
    fontSize: 16,
    textAlign: "center",
    color: colors.text,
  },
  fields: { gap: 12 },
  actions: { alignSelf: "center", width: "88%", gap: 4, marginTop: 18 },
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    columnGap: 6,
  },
  prompt: { fontFamily: "Nunito", color: colors.muted, fontSize: 14 },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginVertical: 3,
  },
  line: { height: 1, width: 50, backgroundColor: colors.loginButtonBorder },
  or: { color: colors.text, fontFamily: "NunitoBold" },
});
