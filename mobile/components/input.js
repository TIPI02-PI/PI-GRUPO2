import {colors } from '../constants/color';
import {View, Text, TextInput, StyleSheet} from "react-native"

export default function Input({
    Label, ...rest
}){
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{Label}</Text>
           <TextInput
  style={styles.input}
  placeholderTextColor={colors.textSecondary}
  accessibilityLabel={Label}
  editable={true}
  showSoftInputOnFocus={true}
  {...rest}
/>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    width: "100%",
  },

  label: {
    color: colors.textOnCard,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10,
  },

  input: {
    backgroundColor: colors.surfaceLight,
    borderColor: colors.inputBorder,
    borderWidth: 1,
    borderRadius: 10,
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 46,
  },
});