import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { useNavigation } from '@react-navigation/native';

export default function SplashScreen() {
  const nav = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <LottieView
        style={styles.lottie}
        autoPlay
        loop={false}
        source={require('../../assets/lotties/splash.json')}
        onAnimationFinish={() => {
          nav.replace('login');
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
