import { View, Text, FlatList, StyleSheet } from 'react-native';
import ChatItem from './ChatItem';
import useUsers from '../hooks/UseUsers';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoSemiBold } from '../../../utils/fonts';
import Animated, { FadeInDown } from 'react-native-reanimated';
import LottieView from 'lottie-react-native';

export default function UsersList() {
  const { users, loading, error } = useUsers();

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
          <Text style={styles.errorText}>{error}</Text>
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
              <ChatItem name={item.name} />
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
