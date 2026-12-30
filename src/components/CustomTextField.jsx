import { View, Text, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoRegular } from '../utils/fonts';
import { useState } from 'react';

export default function CustomTextField({
  icon,
  isPassword = false,
  style,
  error,
  onFocus,
  onBlur,
  ...props
}) {
  const [hidden, setHidden] = useState(isPassword);
  const [focus, setFocus] = useState(false);

  const borderColor = error ? '#D32F2F' : focus ? '#5A0FC8' : '#3D3D3D';

  return (
    <View style={[styles.wrapper, style]}>
      <View style={[styles.container, { borderColor }]}>
        <Icon color="#6e6e6e" name={icon} size={24} />
        <TextInput
          {...props}
          style={styles.input}
          secureTextEntry={hidden}
          cursorColor="#5A0FC8"
          selectionHandleColor="#5A0FC8"
          onFocus={e => {
            setFocus(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocus(false);
            onBlur?.(e);
          }}
        />
        {isPassword && (
          <Icon
            hitSlop={8}
            onPress={() => setHidden(prev => !prev)}
            name={hidden ? 'visibility-off' : 'visibility'}
            size={24}
            color="#6e6e6e"
          />
        )}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  input: {
    paddingStart: 12,
    flex: 1,
    fontFamily: CairoRegular,
    fontSize: 18,
  },
  error: {
    color: '#D32F2F',
    fontFamily: CairoRegular,
    fontSize: 12,
    marginTop: 4,
  },
});
