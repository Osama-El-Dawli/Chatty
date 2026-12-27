import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../../../components/CustomButton';
import CustomTextField from '../../../components/CustomTextField';
import { CairoRegular } from '../../../utils/fonts';

export default function LoginForm() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Login On Your Account</Text>
      <CustomTextField placeholder={'E-Mail'} style={styles.input} />
      <CustomTextField
        placeholder={'Password'}
        style={styles.input}
        isPassword
      />
      <CustomButton style={styles.btn} text={'Login'} />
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
