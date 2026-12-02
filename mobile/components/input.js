import {colors } from '../constants/color';
import {View, Text, TextInput, StyleSheet} from "react-native"

export default function Input({
    Label, ...rest
}){
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{Label}</Text>
            <TextInput style={styles.input}
            placeholderTextColor={colors.textSecondary}
            accessibilityLabel={Label}
            {...rest} />
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    color: colors.textOnCard,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surfaceLight,
    borderColor: colors.inputBorder,
    borderWidth: 1,
    borderRadius: 12,
    color: colors.text,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 54,
  },
});