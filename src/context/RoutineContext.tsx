import React, { createContext, useState, useContext, ReactNode } from 'react';

export type Routine = {
    id: string;
    nombre: string;
    muscleGroup: string;
    duration: number;
    createdAt: string;
};

type RoutineContextType = {
    routines: Routine[];
    addRoutine: (routine: Omit<Routine, 'id' | 'createdAt'>) => void;
    updateRoutine: (id: string, routine: Omit<Routine, 'id' | 'createdAt'>) => void;
    deleteRoutine: (id: string) => void;
};

const RoutineContext = createContext<RoutineContextType | undefined>(undefined);

export function RoutineProvider({ children }: { children: ReactNode }) {
    const [routines, setRoutines] = useState<Routine[]>([
        { id: '1', nombre: 'Rutina de fuerza', muscleGroup: 'Pecho', duration: 60, createdAt: new Date().toLocaleDateString() },
        { id: '2', nombre: 'Rutina de cardio', muscleGroup: 'Piernas', duration: 45, createdAt: new Date().toLocaleDateString() },
    ]);

    const addRoutine = (routine: Omit<Routine, 'id' | 'createdAt'>) => {
        const newRoutine: Routine = {
            ...routine,
            id: Date.now().toString(),
            createdAt: new Date().toLocaleDateString(),
        };
        setRoutines([...routines, newRoutine]);
    };

    const updateRoutine = (id: string, routine: Omit<Routine, 'id' | 'createdAt'>) => {
        setRoutines(routines.map((r) => (r.id === id ? { ...r, ...routine } : r)));
    };

    const deleteRoutine = (id: string) => {
        setRoutines(routines.filter((r) => r.id !== id));
    };

    return (
        <RoutineContext.Provider value={{ routines, addRoutine, updateRoutine, deleteRoutine }}>
            {children}
        </RoutineContext.Provider>
    );

}

export function useRoutine() {
    const context = useContext(RoutineContext);

    if (!context) throw new Error('useRoutine debe ser usado dentro de un RoutineProvider');

    return context;
}