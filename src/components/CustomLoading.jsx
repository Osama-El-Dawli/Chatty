import LottieView from 'lottie-react-native';
import { Modal, View, StyleSheet } from 'react-native';

export default function CustomLoading({ visible }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => {}}
    >
      <View style={styles.container}>
        <LottieView
          style={styles.lottie}
          source={require('../assets/lotties/loading.json')}
          loop
          autoPlay
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000040',
  },
  lottie: {
    width: '50%',
    height: '50%',
  },
});
