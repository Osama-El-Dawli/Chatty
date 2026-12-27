import { View, Text, StyleSheet, Pressable } from 'react-native';
import { CairoMedium, CairoSemiBold } from '../utils/fonts';

export default function CustomButton({ text, style }) {
  return (
    <View style={[{ flexDirection: 'row' }, style]}>
      <Pressable style={styles.btn}>
        <Text style={styles.text}>{text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    flex: 1,
    backgroundColor: '#5A0FC8',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  text: {
    color: '#fff',
    alignSelf: 'center',
    fontSize: 16,
    fontFamily: CairoSemiBold,
  },
});
