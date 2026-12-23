
import React from 'react';

import {
    StyleSheet,
    Text,
    View,
    ScrollView
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRoutine } from '../context/RoutineContext';

export default function DetallePechoScreen({ route }: any) {

    const idToView = route.params?.routineId;
    const { routines } = useRoutine();

    const routine = routines.find(routine => routine.id === idToView);

    if (!routine) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.notFound}>
                    <Ionicons
                        name="alert-circle-outline"
                        size={65}
                        color="#DC2626"
                    />

                    <Text style={styles.notFoundTitle}>
                        Rutina no encontrada
                    </Text>

                    <Text style={styles.notFoundText}>
                        No se pudo encontrar la información de esta rutina.
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >

                {/* ENCABEZADO */}
                <View style={styles.header}>

                    <Text style={styles.title}>
                        Detalle de rutina
                    </Text>

                    <Text style={styles.subtitle}>
                        Información de tu entrenamiento
                    </Text>

                </View>

                {/* ICONO */}
                <View style={styles.iconContainer}>
                    <Ionicons
                        name="barbell-outline"
                        size={65}
                        color="#2563EB"
                    />
                </View>

                {/* INFORMACIÓN DE LA RUTINA */}
                <View style={styles.card}>

                    <Text style={styles.sectionTitle}>
                        Información general
                    </Text>

                    <View style={styles.divider} />

                    {/* NOMBRE */}
                    <Text style={styles.label}>
                        Nombre de la rutina
                    </Text>

                    <Text style={styles.routineName}>
                        {routine.nombre}
                    </Text>

                    {/* GRUPO MUSCULAR */}
                    <Text style={styles.label}>
                        Grupo muscular
                    </Text>

                    <View style={styles.muscleContainer}>

                        <Ionicons
                            name="fitness-outline"
                            size={22}
                            color="#2563EB"
                        />

                        <Text style={styles.muscleText}>
                            {routine.muscleGroup}
                        </Text>

                    </View>

                    {/* DURACIÓN */}
                    <Text style={styles.label}>
                        Duración del entrenamiento
                    </Text>

                    <View style={styles.durationContainer}>

                        <Ionicons
                            name="time-outline"
                            size={22}
                            color="#16A34A"
                        />

                        <Text style={styles.durationText}>
                            {routine.duration} minutos
                        </Text>

                    </View>

                    {/* FECHA */}
                    <Text style={styles.label}>
                        Fecha de creación
                    </Text>

                    <View style={styles.dateContainer}>

                        <Ionicons
                            name="calendar-outline"
                            size={22}
                            color="#64748B"
                        />

                        <Text style={styles.dateText}>
                            {routine.createdAt}
                        </Text>

                    </View>

                </View>

            </ScrollView>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F3F6FB',
    },

    content: {
        padding: 20,
        paddingBottom: 35,
    },

    header: {
        marginTop: 20,
        marginBottom: 25,
    },

    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    subtitle: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 6,
    },

    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 30,
        backgroundColor: '#DBEAFE',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginBottom: 25,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 22,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 18,
    },

    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
        marginTop: 19,
        marginBottom: 9,
    },

    routineName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    muscleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFF6FF',
        padding: 13,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },

    muscleText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2563EB',
        marginLeft: 10,
    },

    durationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0FDF4',
        padding: 13,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },

    durationText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#16A34A',
        marginLeft: 10,
    },

    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        padding: 13,
        borderRadius: 12,
    },

    dateText: {
        fontSize: 14,
        color: '#334155',
        marginLeft: 10,
    },

    notFound: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
    },

    notFoundTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
        marginTop: 15,
    },

    notFoundText: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 21,
    },

});
