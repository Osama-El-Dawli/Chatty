import { View, Text, StyleSheet, ToastAndroid } from 'react-native';
import CustomButton from '../../../components/CustomButton';
import CustomTextField from '../../../components/CustomTextField';
import { CairoRegular } from '../../../utils/fonts';
import { useFormik } from 'formik';
import { loginSchema } from '../schemas/loginSchema';
import { getAuthError, login } from '../../../services/authService';
import CustomLoading from '../../../components/CustomLoading';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/userSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function LoginForm() {
  const dispatch = useDispatch();
  const nav = useNavigation();
  const {
    values,
    errors,
    handleChange,
    handleBlur,
    handleSubmit,
    touched,
    isSubmitting,
  } = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: loginSchema,
    onSubmit: async formValues => {
      try {
        const data = await login(formValues);
        dispatch(setUser(data));
        await AsyncStorage.setItem('isLoggedIn', 'true');
        ToastAndroid.show('Login Successfully', ToastAndroid.SHORT);
        nav.replace('home');
      } catch (error) {
        console.log(error);
        ToastAndroid.show(getAuthError(error), ToastAndroid.SHORT);
      }
    },
  });
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Login On Your Account</Text>
      <CustomTextField
        icon="email"
        placeholder="E-Mail"
        style={styles.input}
        value={values.email}
        onChangeText={handleChange('email')}
        onBlur={handleBlur('email')}
        error={touched.email && errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <CustomTextField
        icon="lock"
        placeholder="Password"
        style={styles.input}
        isPassword
        value={values.password}
        onChangeText={handleChange('password')}
        onBlur={handleBlur('password')}
        error={touched.password && errors.password}
        autoCapitalize="none"
      />
      <CustomButton
        style={styles.btn}
        text="Login"
        onPress={handleSubmit}
        disabled={isSubmitting}
      />
      <CustomLoading visible={isSubmitting} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 24,
    paddingTop: 32,
    alignItems: 'flex-start',
  },
  title: {
    alignSelf: 'center',
    fontFamily: CairoRegular,
    fontSize: 24,
    marginBottom: 24,
  },
  input: {
    marginBottom: 12,
  },
  btn: {
    marginTop: 12,
    marginBottom: 24,
  },
});
