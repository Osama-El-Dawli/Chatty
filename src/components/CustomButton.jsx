import { View, Text, StyleSheet, Pressable } from 'react-native';
import { CairoSemiBold } from '../utils/fonts';

export default function CustomButton({ text, style, onPress, disabled }) {
  return (
    <View style={[styles.wrapper, style]}>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={[styles.btn, disabled && styles.dimmed]}
      >
        <Text style={styles.text}>{text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
  },
  btn: {
    flex: 1,
    backgroundColor: '#5A0FC8',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  dimmed: {
    opacity: 0.6,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontFamily: CairoSemiBold,
  },
});
