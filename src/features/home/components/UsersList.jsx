import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import ChatItem from './ChatItem';
import useUsers from '../hooks/UseUsers';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoSemiBold } from '../../../utils/fonts';
import Animated, { FadeInDown } from 'react-native-reanimated';
import LottieView from 'lottie-react-native';
import { useNavigation } from '@react-navigation/native';

export default function UsersList() {
  const { users, loading, error, fetchUsers } = useUsers();
  const nav = useNavigation();

  return (
    <View style={{ flex: 1 }}>
      {loading ? (
        <View style={styles.empty}>
          <LottieView
            width={'20%'}
            height={'20%'}
            autoPlay
            loop
            source={require('../../../assets/lotties/loading.json')}
          />
        </View>
      ) : error ? (
        <View style={styles.empty}>
          <Icon color="#8e659f" size={200} name="error" />
          <Text style={styles.errorText}>{error}</Text>
          <Pressable hitSlop={8} onPress={() => fetchUsers}>
            <Text
              style={{
                color: '#5A0FC8',
                borderRadius: 50,
                borderTopWidth: 1,
                borderColor: '#5A0FC8',
              }}
            >
              Retry
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{ flexGrow: 1 }}
          ListEmptyComponent={() => (
            <View style={styles.empty}>
              <Icon color="#8e659f" size={200} name="people" />
              <Text style={styles.emptyText}>No users found</Text>
            </View>
          )}
          data={users}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.duration(600).delay(index * 100)}
            >
              <ChatItem
                onPress={() => nav.navigate('chat', { user: item })}
                name={item.name}
              />
            </Animated.View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontFamily: CairoSemiBold,
    color: '#750b8f',
  },
  errorText: {
    fontSize: 18,
    fontFamily: CairoSemiBold,
    color: 'red',
  },
});
