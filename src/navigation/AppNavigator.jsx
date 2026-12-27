const {
  createNativeStackNavigator,
} = require('@react-navigation/native-stack');
import { screens } from './screens';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      {screens.map(screen => (
        <Stack.Screen
          options={{
            headerShown: false,
            contentStyle: { backgroundColor: '#fff' },
          }}
          name={screen.name}
          component={screen.component}
        />
      ))}
    </Stack.Navigator>
  );
}
