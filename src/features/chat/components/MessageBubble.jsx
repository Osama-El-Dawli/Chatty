import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoRegular } from '../../../utils/fonts';

export default function MessageBubble({
  message = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  time = '10:33 PM',
  isMe = true,
}) {
  return (
    <View style={[styles.container, isMe && styles.meContainer]}>
      <View
        style={[styles.avatar, isMe ? styles.meAvatar : styles.otherAvatar]}
      >
        <Icon name="person" size={20} color={isMe ? '#fff' : '#5A0FC8'} />
      </View>

      <View
        style={[styles.bubble, isMe ? styles.meBubble : styles.otherBubble]}
      >
        <Text style={[styles.text, isMe && styles.meText]}>{message}</Text>
        {!!time && (
          <Text style={[styles.time, isMe && styles.meText]}>{time}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  meContainer: {
    flexDirection: 'row-reverse',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meAvatar: {
    backgroundColor: '#5A0FC8',
  },
  otherAvatar: {
    borderWidth: 1,
    borderColor: '#5A0FC8',
  },
  bubble: {
    flexShrink: 1,
    maxWidth: '75%',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  meBubble: {
    backgroundColor: '#5A0FC8',
    borderBottomRightRadius: 0,
  },
  otherBubble: {
    backgroundColor: '#cfbfe4',
    borderBottomLeftRadius: 0,
  },
  text: {
    fontSize: 14,
    fontFamily: CairoRegular,
    color: '#000',
  },
  time: {
    fontSize: 10,
    fontFamily: CairoRegular,
    color: '#000',
    opacity: 0.6,
    alignSelf: 'flex-end',
  },
  meText: {
    color: '#fff',
  },
});
