import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../../../components/CustomButton';
import CustomTextField from '../../../components/CustomTextField';
import { CairoRegular } from '../../../utils/fonts';
import { useFormik } from 'formik';
import { loginSchema } from '../schemas/loginSchema';

export default function LoginForm() {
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
    onSubmit: async ({ email, password }) => {
      console.log(email);
      console.log(password);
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
