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
        backgroundColor: "#FACC15",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        width: "100%",
    },
    buttonText: {
        color: "#000",
        fontSize: 16,
        fontWeight: "bold",
    },
    link: {
        padding: 12,
        alignItems: "center",
    },
    linkText: {
        color: "#D4A900",
        fontSize: 14,
        fontWeight: "600",
    },
    pressed: {
        opacity: 0.7,
    },
});