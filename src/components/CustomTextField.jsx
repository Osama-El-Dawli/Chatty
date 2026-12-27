import { View, Text, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoRegular } from '../utils/fonts';
import { useState } from 'react';

export default function CustomTextField({
  placeholder,
  isPassword = false,
  value,
  onChange,
  style,
}) {
  const [visible, setVisible] = useState(true);
  const [focus, setFocus] = useState(false);
  return (
    <View
      style={[
        style,
        styles.container,
        { borderColor: focus ? '#5A0FC8' : '#3D3D3D' },
      ]}
    >
      <Icon color={'#6e6e6e'} name={isPassword ? 'lock' : 'mail'} size={24} />
      <TextInput
        secureTextEntry={visible}
        style={[styles.input]}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        cursorColor={'#5A0FC8'}
        selectionHandleColor={'#5A0FC8'}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
      />
      {isPassword ? (
        visible ? (
          <Icon
            hitSlop={8}
            onPress={() => {
              setVisible(!visible);
            }}
            size={24}
            color={'#6e6e6e'}
            name={'visibility-off'}
          />
        ) : (
          <Icon
            hitSlop={8}
            onPress={() => {
              setVisible(!visible);
            }}
            name={'visibility'}
            size={24}
            color={'#6e6e6e'}
          />
        )
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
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
});
