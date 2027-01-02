import { View, Text, StyleSheet, Pressable } from 'react-native';
import HomeHeader from './components/HomeHeader';
import UsersList from './components/UsersList';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <HomeHeader />
      <UsersList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
