import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  StyleSheet,
  Pressable,
} from 'react-native';
import Header from './components/Header';
import RegisterForm from './components/RegisterForm';
import { useNavigation } from '@react-navigation/native';
import { CairoRegular, CairoSemiBold } from '../../utils/fonts';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function RegisterScreen() {
  const nav = useNavigation();
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView
        style={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <RegisterForm />
        <Animated.View
          style={styles.haveAccount}
          entering={FadeInDown.delay(500).duration(800)}
        >
          <Text style={styles.haveAccountText}>Already have account? </Text>
          <Pressable
            onPress={() => {
              nav.goBack();
            }}
          >
            <Text
              style={[
                styles.haveAccountText,
                { color: '#5A0FC8', fontFamily: CairoSemiBold },
              ]}
            >
              Sign In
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
