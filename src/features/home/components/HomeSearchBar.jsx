import { View, Text, StyleSheet, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoRegular } from '../../../utils/fonts';

export default function HomeSearchBar() {
  return (
    <View style={styles.container}>
      <Icon name={'search'} size={24} />
      <TextInput
        style={styles.search}
        cursorColor={'#5A0FC8'}
        selectionHandleColor={'#5A0FC8'}
        placeholder="Search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 28,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 24,
  },
  search: {
    flex: 1,
    marginStart: 4,
    fontFamily: CairoRegular,
  },
});
