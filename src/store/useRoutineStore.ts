import create from 'zustand';

export type RoutineStep = {
    id: string;
    name: string;
    product: string;
    completed: boolean;
};

const INITIAL_ROUTINE: RoutineStep[] = [];

type RoutineState = {
    steps: RoutineStep[];
    addStep: (step: RoutineStep) => void;
    setSteps: (steps: RoutineStep[]) => void;
    removeStep: (id: string) => void;
};

export const useRoutineStore = create<RoutineState>((set) => ({
    steps: INITIAL_ROUTINE,
    addStep: (step) => set((state) => ({ steps: [...state.steps, step] })),
    setSteps: (steps) => set({ steps }),
    removeStep: (id) =>
        set((state) => ({
            steps: state.steps.filter((s) => s.id !== id),
        })),
}));
