
import 'react-native-gesture-handler';


import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DrawerNavegador from './src/navigators/DrawerNavegador';

import DetallePechoScreen from './src/screens/DetallePechoScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Principal"
          component={DrawerNavegador}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="DetallePecho"
          component={DetallePechoScreen}
          options={{
            title: 'Detalles de Rutina',

            headerStyle: {
              backgroundColor: '#1769AA',
            },

            headerTintColor: '#FFFFFF',
          }}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}
