import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import Header from '../../assets/svgs/header.svg';
import { CairoBold } from '../../utils/fonts';
import Animated, { FadeInUp } from 'react-native-reanimated';
import LoginForm from './components/LoginForm';

export default function LoginScreen() {
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={styles.container}
      >
        <View style={{ alignItems: 'center' }}>
          <Animated.View entering={FadeInUp.duration(800)}>
            <Header />
          </Animated.View>
          <Animated.Text
            entering={FadeInUp.delay(400).duration(600)}
            style={styles.appName}
          >
            Chatty
          </Animated.Text>
        </View>
        <LoginForm />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  header: {
    position: 'relative',
  },
  appName: {
    color: '#fff',
    fontSize: 80,
    fontFamily: CairoBold,
    top: 60,
    position: 'absolute',
  },
});
