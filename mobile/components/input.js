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
       marginBottom: 16
   },
   label: {
       color: colors.textSecondary,
       fontSize: 14,
       marginBottom: 6,
   },
   input: {
       backgroundColor: colors.surfaceLight,
borderColor: colors.text,
borderWidth: 1,
borderRadius: 8,
color: colors.text,
paddingHorizontal: 12,
minHeight: 44,
   },
});