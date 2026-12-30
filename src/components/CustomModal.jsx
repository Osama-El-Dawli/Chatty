import LottieView from 'lottie-react-native';
import { Modal, View, Text, StyleSheet } from 'react-native';
import CustomButton from './CustomButton';
import { CairoSemiBold } from '../utils/fonts';

export default function CustomModal({ visible, onPress }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <LottieView
            style={styles.lottie}
            source={require('../assets/lotties/success.json')}
            autoPlay
            loop={false}
          />
          <Text style={styles.title}>Registration Successful</Text>
          <CustomButton text="Login" onPress={onPress} style={styles.btn} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#00000060',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  lottie: { width: 150, height: 150 },
  title: { fontFamily: CairoSemiBold, fontSize: 18, marginVertical: 16 },
  btn: { alignSelf: 'stretch' },
});
