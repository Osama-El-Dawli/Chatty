import { View, Text, StyleSheet, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoRegular, CairoSemiBold } from '../../../utils/fonts';

export default function ChatItem({
  name = 'Osama',
  lastMessage = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
  time = '10 min',
  unread = 2,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={styles.avatar}>
        <Icon name="person" size={32} color="#5A0FC8" />
      </View>

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <Text style={styles.time}>{time}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.message} numberOfLines={2}>
            {lastMessage}
          </Text>
          {unread > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {unread > 99 ? '99+' : unread}
              </Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#BD9FE9',
    marginBottom: 4,
  },
  pressed: { backgroundColor: '#5A0FC810' },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#5A0FC8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1, marginStart: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { flex: 1, fontFamily: CairoSemiBold, fontSize: 16, color: '#2A2A2A' },
  time: {
    fontFamily: CairoRegular,
    fontSize: 12,
    color: '#6e6e6e',
    marginStart: 8,
  },
  message: {
    lineHeight: 20,
    paddingTop: 2,
    flex: 1,
    fontFamily: CairoRegular,
    fontSize: 14,
    color: '#6e6e6e',
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 4,
    paddingHorizontal: 6,
    marginStart: 8,
    backgroundColor: '#5A0FC8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 12, fontFamily: CairoSemiBold },
});
