
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import TabNavegador from './TabNavigator';
import ConfiguracionScreen from '../screens/ConfiguracionScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavegador() {
  return (
    <Drawer.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#1769AA',
        },
        headerTintColor: '#FFFFFF',

        drawerActiveTintColor: '#1769AA',
        drawerInactiveTintColor: '#64748B',

        drawerIcon: ({ color, size }) => {
          let nombreIcono: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Mi Entrenamiento') {
            nombreIcono = 'fitness';
          } else {
            nombreIcono = 'settings';
          }

          return (
            <Ionicons
              name={nombreIcono}
              size={size}
              color={color}
            />
          );
        },
      })}
    >

      <Drawer.Screen
        name="Mi Entrenamiento"
        component={TabNavegador}
        options={{ title: 'GymPro Mateo Muñoz' }}
      />

      <Drawer.Screen
        name="Configuración"
        component={ConfiguracionScreen}
        options={{ title: 'Configuración' }}
      />

    </Drawer.Navigator>
  );
}
