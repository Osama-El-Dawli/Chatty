import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Pressable,
  Text,
} from 'react-native';
import { CairoRegular, CairoSemiBold } from '../../utils/fonts';
import Animated, { FadeInDown } from 'react-native-reanimated';
import LoginForm from './components/LoginForm';
import { useNavigation } from '@react-navigation/native';
import Header from './components/Header';

export default function LoginScreen() {
  const nav = useNavigation();
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={styles.container}
      >
        <Header />
        <LoginForm />
        <Animated.View
          style={styles.haveAccount}
          entering={FadeInDown.delay(500).duration(800)}
        >
          <Text style={styles.haveAccountText}>don't have account? </Text>
          <Pressable
            onPress={() => {
              nav.navigate('register');
            }}
          >
            <Text
              style={[
                styles.haveAccountText,
                { color: '#5A0FC8', fontFamily: CairoSemiBold },
              ]}
            >
              Sign Up
            </Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  haveAccount: {
    flexDirection: 'row',
    marginTop: 32,
    paddingBottom: 24,
    alignSelf: 'center',
  },
  haveAccountText: {
    fontFamily: CairoRegular,
    fontSize: 14,
    color: '#2A2A2A',
  },
});
