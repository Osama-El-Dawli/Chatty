import { View, Text, Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoBold } from '../../../utils/fonts';
import HomeSearchBar from './HomeSearchBar';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { logout } from '../../../services/authService';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { clearUser } from '../../auth/redux/userSlice';

export default function HomeHeader() {
  const dispatch = useDispatch();
  const nav = useNavigation();

  return (
    <Animated.View entering={FadeInUp.duration(800)} style={styles.header}>
      <View style={styles.headerRow}>
        <Text style={styles.appName}>Chatty App</Text>
        <Icon
          hitSlop={8}
          onPress={() => {}}
          name={'notifications-active'}
          size={30}
          color={'#fff'}
        />
        <Pressable
          onPress={() => {
            logout();
            dispatch(clearUser());
            AsyncStorage.setItem('isLoggedIn', 'false');
            nav.replace('login');
          }}
          hitSlop={8}
          style={styles.profile}
        >
          <Icon name={'person'} size={30} color={'#fff'} />
        </Pressable>
      </View>
      <HomeSearchBar />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 32,
    backgroundColor: '#7B3FD3',
    borderBottomEndRadius: 40,
    borderBottomStartRadius: 40,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appName: {
    flex: 1,
    color: '#fff',
    fontFamily: CairoBold,
    fontSize: 32,
  },
  profile: {
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#fff',
    padding: 4,
    marginStart: 12,
  },
});
