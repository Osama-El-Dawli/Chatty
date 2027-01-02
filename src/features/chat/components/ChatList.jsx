import { useRef } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import MessageBubble from './MessageBubble';
import LottieView from 'lottie-react-native';


export default function ChatList({ messages }) {
  const listRef = useRef(null);

  return (
    <FlatList
      ref={listRef}
      data={messages}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <MessageBubble
          message={item.text}
          time={item.time}
          isMe={item.senderId === 'me'}
        />
      )}
      ListEmptyComponent={() => (
        <View style={styles.empty}>
          <LottieView
            width={'100%'}
            height={'100%'}
            autoPlay
            loop
            source={require('../../../assets/lotties/chat.json')}
          />
        </View>
      )}
      onLayout={() => listRef.current?.scrollToEnd()}
      onContentSizeChange={() => listRef.current?.scrollToEnd()}
      style={styles.list}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingVertical: 16,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
