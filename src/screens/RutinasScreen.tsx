
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoutine } from '../context/RoutineContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';

export default function RutinasScreen({ navigation }: any) {

  const { routines, deleteRoutine } = useRoutine();

  return (
    <SafeAreaView style={styles.container}>

      {/* ENCABEZADO */}
      <View style={styles.header}>

        <View>
          <Text style={styles.title}>
            Mis rutinas
          </Text>

          <Text style={styles.subtitle}>
            Organiza tus entrenamientos
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddRoutine')}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>

      </View>

      {/* LISTA DE RUTINAS */}
      <FlatList
        data={routines}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => {

          return (

            <View style={styles.card}>

              {/* INFORMACIÓN */}
              <View style={styles.routineInfo}>

                <View style={styles.routineIcon}>
                  <Ionicons
                    name="barbell-outline"
                    size={27}
                    color="#2563EB"
                  />
                </View>

                <View style={styles.details}>

                  <Text style={styles.routineName}>
                    {item.nombre}
                  </Text>

                  <View style={styles.muscleContainer}>
                    <Ionicons
                      name="fitness-outline"
                      size={15}
                      color="#64748B"
                    />

                    <Text style={styles.muscleText}>
                      {item.muscleGroup}
                    </Text>
                  </View>

                  <View style={styles.durationContainer}>
                    <Ionicons
                      name="time-outline"
                      size={15}
                      color="#16A34A"
                    />

                    <Text style={styles.durationText}>
                      {item.duration} minutos
                    </Text>
                  </View>

                </View>

              </View>

              {/* BOTONES DE ACCIÓN */}
              <View style={styles.actions}>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => navigation.navigate('AddRoutine', { routineId: item.id })}
                >
                  <Ionicons
                    name="pencil"
                    size={20}
                    color="#2563EB"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => navigation.navigate('DetallePecho', { routineId: item.id })}
                >
                  <Ionicons
                    name="eye-outline"
                    size={20}
                    color="#16A34A"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => deleteRoutine(item.id)}
                >
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    color="#DC2626"
                  />
                </TouchableOpacity>

              </View>

            </View>

          );
        }}

        ListEmptyComponent={
          <View style={styles.emptyContainer}>

            <Ionicons
              name="barbell-outline"
              size={65}
              color="#94A3B8"
            />

            <Text style={styles.emptyTitle}>
              No tienes rutinas
            </Text>

            <Text style={styles.emptyText}>
              Agrega tu primera rutina y comienza a organizar tus entrenamientos.
            </Text>

          </View>
        }

      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F6FB',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    marginTop: 5,
  },

  addButton: {
    backgroundColor: '#2563EB',
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  list: {
    paddingBottom: 25,
    flexGrow: 1,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  routineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  routineIcon: {
    width: 55,
    height: 55,
    borderRadius: 16,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  details: {
    flex: 1,
    marginLeft: 14,
  },

  routineName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 7,
  },

  muscleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  muscleText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 6,
  },

  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  durationText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16A34A',
    marginLeft: 6,
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    marginTop: 15,
    paddingTop: 12,
    gap: 12,
  },

  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
    paddingHorizontal: 20,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 15,
  },

  emptyText: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 7,
    textAlign: 'center',
    lineHeight: 21,
  },

});
