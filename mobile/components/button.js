import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/color';

export default function Button({ title, onPress, variant = "primary"}){
    const isLink = variant === "link"

    return (
        <Pressable
        onPress={onPress}
        accessibilityRole='button'
        accessibilityLabel={title}
        style={({pressed}) => [
            isLink ? styles.link : styles.primary,
            pressed && styles.pressed
        ]}
        >
            <Text style={isLink ? styles.linkText : styles.primaryText}>
                {title}
            </Text>
        </Pressable>
        
    )      
}

const styles = StyleSheet.create({
    primary: {
        backgroundColor: colors.primary,
        borderRadius: 10,
        paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryText: {
    color: colors.text,
    fontSize: 17,
    fontWeight: 'bold',
  },
  link: {
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  linkText: {
    color: colors.textSecondary,
    fontSize: 15,
  },
})