import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Send from '../../../assets/svgs/send.svg';
import { CairoRegular } from '../../../utils/fonts';
import { useState } from 'react';

export default function ChatTextInput({ onSend }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText('');
  };

  return (
    <View style={styles.container}>
      <Icon name="mood" size={32} />
      <TextInput
        value={text}
        onChangeText={setText}
        cursorColor={'#5A0FC8'}
        selectionHandleColor={'#5A0FC8'}
        style={styles.input}
        placeholder="Type message here..."
      />
      <Pressable onPress={handleSend} style={styles.sendButton}>
        <Send style={{ marginEnd: 12, marginTop: 12, margin: 8 }} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginBottom: 20,
    paddingStart: 14,
    borderRadius: 100,
    backgroundColor: '#fff',
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 14,
        spreadDistance: 3,
        color: 'rgba(0, 0, 0, 0.12)',
      },
    ],
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: CairoRegular,
  },
  sendButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5A0FC8',
    borderRadius: 25,
    margin: 8,
  },
});
