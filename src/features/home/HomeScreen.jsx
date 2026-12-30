import { View, Text, StyleSheet, Pressable } from 'react-native';
import HomeHeader from './components/HomeHeader';
import ChatItem from './components/ChatItem';

export default function HomeScreen() {
  return (
    <View>
      <HomeHeader />
      <ChatItem />
      <ChatItem />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
});
