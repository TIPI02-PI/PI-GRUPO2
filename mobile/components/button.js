import { colors } from "../constants/color.js";
import { Text, StyleSheet, Pressable } from "react-native";

export default function Button({ title, onPress, variant = "primary" }) {
    const isLink = variant === "link";

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={title}
            style={({ pressed }) => [
                isLink ? styles.link : styles.primary,
                pressed && styles.pressed
            ]}
        >
            <Text style={isLink ? styles.linkText : styles.buttonText}>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
  primary: {
    backgroundColor: colors.loginButton,
    borderColor: colors.loginButtonBorder,
    borderWidth: 1,
    borderRadius: 10,
    minHeight: 52,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    width: "100%",
    maxWidth: 282,
  },

  buttonText: {
    color: colors.textOnPrimary,
    fontSize: 19,
    fontWeight: "800",
    textAlign: "center",
  },

  link: {
    padding: 6,
    alignItems: "center",
    alignSelf: "center",
  },

  linkText: {
    color: colors.link,
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },

  pressed: {
    opacity: 0.7,
  },
});