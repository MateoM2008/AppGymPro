
import 'react-native-gesture-handler';


import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DrawerNavegador from './src/navigators/DrawerNavegador';

import DetallePechoScreen from './src/screens/DetallePechoScreen';

import { RoutineProvider } from './src/context/RoutineContext';
import AddRoutineScreen from './src/screens/AddRoutineScreen';

export type RootStackParamList = {
  Principal: undefined;
  DetallePecho: { routineId: string };
  AddRoutine: { routineId ?: string | undefined };
};
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <RoutineProvider>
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
            }}
          />
          <Stack.Screen
            name="AddRoutine"
            component={AddRoutineScreen}
            options={
              ({ route }) => ({
                title: route.params?.routineId  ? 'Editar Rutina' : 'Agregar Rutina'
              })
            }
          />

        </Stack.Navigator>

      </NavigationContainer>
    </RoutineProvider>
  );
}
