
import React, { useState, useEffect } from 'react';

import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
    ScrollView
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRoutine } from '../context/RoutineContext';

export default function AddRoutineScreen({ route, navigation }: any) {

    const { addRoutine, updateRoutine, routines } = useRoutine();
    const idToEdit = route.params?.routineId;

    const [name, setName] = useState('');
    const [muscleGroup, setMuscleGroup] = useState('');
    const [durationString, setDurationString] = useState('');
    const [createdAt, setCreatedAt] = useState('');

    useEffect(() => {
        if (idToEdit) {
            const routine = routines.find(r => r.id === idToEdit);

            if (routine) {
                setName(routine.nombre);
                setMuscleGroup(routine.muscleGroup);
                setDurationString(routine.duration.toString());
                setCreatedAt(routine.createdAt);
            }
        }
    }, [idToEdit]);

    const handleSave = () => {

        if (!name.trim() || !muscleGroup.trim() || !durationString.trim()) {
            Alert.alert('Error', 'Por favor, complete todos los campos');
            return;
        }

        const duration = Number(durationString);

        if (!Number.isInteger(duration) || duration <= 0) {
            Alert.alert('Error', 'La duración debe ser un número entero positivo');
            return;
        }

        if (idToEdit) {
            updateRoutine(idToEdit, {
                nombre: name,
                muscleGroup,
                duration
            });
        } else {
            addRoutine({
                nombre: name,
                muscleGroup,
                duration
            });
        }

        navigation.goBack();
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >

            {/* ENCABEZADO */}
            <View style={styles.header}>

                <Text style={styles.title}>
                    {idToEdit ? 'Editar rutina' : 'Nueva rutina'}
                </Text>

                <Text style={styles.subtitle}>
                    {idToEdit
                        ? 'Modifica la información de tu entrenamiento'
                        : 'Registra una nueva rutina de entrenamiento'
                    }
                </Text>

            </View>

            {/* ICONO */}
            <View style={styles.iconContainer}>
                <Ionicons
                    name="barbell-outline"
                    size={58}
                    color="#2563EB"
                />
            </View>

            {/* FORMULARIO */}
            <View style={styles.card}>

                <Text style={styles.sectionTitle}>
                    Información del entrenamiento
                </Text>

                {/* NOMBRE */}
                <Text style={styles.label}>
                    Nombre de la rutina
                </Text>

                <View style={styles.inputContainer}>

                    <Ionicons
                        name="fitness-outline"
                        size={21}
                        color="#64748B"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Ej. Entrenamiento de pecho"
                        placeholderTextColor="#94A3B8"
                        value={name}
                        onChangeText={setName}
                    />

                </View>

                {/* GRUPO MUSCULAR */}
                <Text style={styles.label}>
                    Grupo muscular
                </Text>

                <View style={styles.inputContainer}>

                    <Ionicons
                        name="body-outline"
                        size={21}
                        color="#64748B"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Ej. Pecho, Espalda, Piernas"
                        placeholderTextColor="#94A3B8"
                        value={muscleGroup}
                        onChangeText={setMuscleGroup}
                    />

                </View>

                {/* DURACIÓN */}
                <Text style={styles.label}>
                    Duración (minutos)
                </Text>

                <View style={styles.inputContainer}>

                    <Ionicons
                        name="time-outline"
                        size={21}
                        color="#64748B"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Ej. 45"
                        placeholderTextColor="#94A3B8"
                        value={durationString}
                        onChangeText={setDurationString}
                        keyboardType="number-pad"
                    />

                </View>

                {/* BOTÓN GUARDAR */}
                <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSave}
                    activeOpacity={0.8}
                >

                    <Ionicons
                        name={idToEdit ? "save-outline" : "add-circle-outline"}
                        size={22}
                        color="#FFFFFF"
                    />

                    <Text style={styles.saveButtonText}>
                        {idToEdit ? 'Actualizar rutina' : 'Guardar rutina'}
                    </Text>

                </TouchableOpacity>

                {/* BOTÓN CANCELAR */}
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                >

                    <Text style={styles.cancelButtonText}>
                        Cancelar
                    </Text>

                </TouchableOpacity>

            </View>

        </ScrollView>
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
        fontSize: 27,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    subtitle: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 6,
        lineHeight: 21,
    },

    iconContainer: {
        width: 110,
        height: 110,
        borderRadius: 28,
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
        marginBottom: 12,
    },

    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#334155',
        marginTop: 18,
        marginBottom: 9,
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        paddingHorizontal: 13,
        minHeight: 53,
    },

    input: {
        flex: 1,
        fontSize: 15,
        color: '#1E293B',
        marginLeft: 10,
        paddingVertical: 12,
    },

    saveButton: {
        flexDirection: 'row',
        backgroundColor: '#2563EB',
        height: 54,
        borderRadius: 13,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 28,
        elevation: 3,
        gap: 9,
    },

    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },

    cancelButton: {
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
    },

    cancelButtonText: {
        color: '#64748B',
        fontSize: 15,
        fontWeight: '600',
    },

});
