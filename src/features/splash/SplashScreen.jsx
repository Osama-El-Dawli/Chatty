import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { getDataById } from '../../services/firestoreServices';
import { getAuth } from '@react-native-firebase/auth';
import { setUser } from '../auth/redux/userSlice';

export default function SplashScreen() {
  const nav = useNavigation();
  const dispatch = useDispatch();
  return (
    <SafeAreaView style={styles.container}>
      <LottieView
        style={styles.lottie}
        autoPlay
        loop={false}
        source={require('../../assets/lotties/splash.json')}
        onAnimationFinish={async () => {
          const loggedIn = await AsyncStorage.getItem('isLoggedIn');
          if (loggedIn === 'true') {
            const userData = await getDataById({
              path: 'users',
              id: getAuth().currentUser.uid,
            });
            dispatch(setUser(userData));
            nav.replace('home');
          } else nav.replace('login');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  lottie: {
    width: '100%',
    height: '100%',
  },
});
