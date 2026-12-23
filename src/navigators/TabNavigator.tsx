import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProgresoScreen from '../screens/ProgresoScreen';
import RutinasScreen from '../screens/RutinasScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: '#1769AA',
            tabBarInactiveTintColor: '#94A3B8',
            tabBarIcon: ({ focused, color, size }) => {
                let iconName: keyof typeof Ionicons.glyphMap = 'help-circle';

                if (route.name === 'Progreso') {
                    iconName = 'stats-chart';
                } else if (route.name === 'Rutinas') {
                    iconName = 'barbell';
                }
                
                return <Ionicons name={iconName} size={size} color={color} />;
            }
        })}>    
            <Tab.Screen
                name="Rutinas"
                component={RutinasScreen}
                options={{ title: 'Rutinas' }} />
            <Tab.Screen
                name="Progreso"
                component={ProgresoScreen}
                options={{ title: 'Progreso' }} />
        </Tab.Navigator>
    );
}

