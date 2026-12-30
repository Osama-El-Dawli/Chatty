import { View, Text, StyleSheet } from 'react-native';
import CustomTextField from '../../../components/CustomTextField';
import CustomButton from '../../../components/CustomButton';
import { CairoRegular } from '../../../utils/fonts';
import { useFormik } from 'formik';
import { registerSchema } from '../schemas/registerSchema';

export default function RegisterForm() {
  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    handleBlur,
    isSubmitting,
    touched,
  } = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
    },
    validationSchema: registerSchema,
    onSubmit: async ({ name, email, password }) => {
      console.log(name + email + password);
    },
  });
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Create Your Account</Text>
      <CustomTextField
        placeholder={'Name'}
        style={styles.input}
        icon={'person'}
        value={values.name}
        onChangeText={handleChange('name')}
        onBlur={handleBlur('name')}
        error={touched.name && errors.name}
        keyboardType="default"
      />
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
        onPress={handleSubmit}
        disabled={isSubmitting}
        style={styles.btn}
        text={'Register'}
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
