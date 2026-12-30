import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import SvgHeader from '../../../assets/svgs/header.svg';
import { CairoBold } from '../../../utils/fonts';

export default function Header() {
  return (
    <View style={{ alignItems: 'center' }}>
      <Animated.View entering={FadeInUp.duration(800)}>
        <SvgHeader />
      </Animated.View>
      <Animated.Text
        entering={FadeInUp.delay(400).duration(600)}
        style={styles.appName}
      >
        Chatty
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
