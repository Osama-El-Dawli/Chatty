import { useNavigation, useRoute } from '@react-navigation/native';
import { View, Text, StyleSheet, KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import { CairoMedium, CairoSemiBold } from '../../utils/fonts';
import Animated, { SlideInDown } from 'react-native-reanimated';
import ChatList from './components/ChatList';
import ChatTextInput from './components/ChatTextInput';
import useMessages from './hooks/UseMessages';

export default function ChatScreen() {
  const route = useRoute();
  const user = route.params?.user;
  const nav = useNavigation();
  const { messages, sendMessage } = useMessages();

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <View style={styles.headerRow}>
          <Icon
            hitSlope={8}
            onPress={() => nav.goBack()}
            name={'arrow-back'}
            color={'#fff'}
            size={24}
          />
          <View style={{ paddingStart: 16 }}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        </View>
        <Animated.View
          entering={SlideInDown.duration(600)}
          style={styles.screenBody}
        >
          <ChatList messages={messages} />
          <ChatTextInput onSend={sendMessage} />
        </Animated.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5A0FC8',
  },
  headerRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  name: {
    color: '#fff',
    fontSize: 22,
    fontFamily: CairoSemiBold,
  },
  email: {
    color: '#fff',
    fontSize: 16,
    fontFamily: CairoMedium,
  },
  screenBody: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopEndRadius: 40,
    borderTopStartRadius: 40,
  },
});
