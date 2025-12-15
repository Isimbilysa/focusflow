import { create } from 'zustand';
import { Routine, RoutineStep } from '../types';
import { storage } from '../utils/storage';
import { colors } from '../types/theme';

interface RoutinesState {
  routines: Routine[];
  isLoading: boolean;
  currentRoutine: Routine | null;
  currentStepIndex: number;
  initializeRoutines: () => Promise<void>;
  addRoutine: (routine: Omit<Routine, 'id' | 'createdAt'>) => Promise<void>;
  updateRoutine: (id: string, updates: Partial<Routine>) => Promise<void>;
  deleteRoutine: (id: string) => Promise<void>;
  setCurrentRoutine: (routine: Routine | null) => void;
  setCurrentStepIndex: (index: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetRoutine: () => void;
}

const DEFAULT_ROUTINES: Routine[] = [
  {
    id: 'morning-1',
    name: 'Morning Routine',
    description: 'Start your day right',
    color: colors.primary,
    createdAt: new Date(),
    steps: [
      {
        id: 'm1',
        title: 'Wake Up',
        description: 'Get out of bed',
        icon: '🌅',
        color: colors.primary,
        order: 0,
      },
      {
        id: 'm2',
        title: 'Drink Water',
        description: 'Hydrate your body',
        icon: '💧',
        color: colors.primaryLight,
        order: 1,
      },
      {
        id: 'm3',
        title: 'Meditate',
        description: '5 minutes of mindfulness',
        icon: '🧘',
        color: colors.calm,
        order: 2,
      },
    ],
  },
  {
    id: 'night-1',
    name: 'Night Routine',
    description: 'Wind down for sleep',
    color: colors.secondary,
    createdAt: new Date(),
    steps: [
      {
        id: 'n1',
        title: 'Journal',
        description: 'Write down your thoughts',
        icon: '📝',
        color: colors.secondary,
        order: 0,
      },
      {
        id: 'n2',
        title: 'Read',
        description: '10 minutes of reading',
        icon: '📚',
        color: colors.secondary,
        order: 1,
      },
      {
        id: 'n3',
        title: 'Sleep',
        description: 'Time to rest',
        icon: '😴',
        color: colors.calm,
        order: 2,
      },
    ],
  },
];

export const useRoutinesStore = create<RoutinesState>((set, get) => ({
  routines: [],
  isLoading: false,
  currentRoutine: null,
  currentStepIndex: 0,

  initializeRoutines: async () => {
    set({ isLoading: true });
    try {
      const saved = await storage.getRoutines();
      if (saved && saved.length > 0) {
        const routines = saved.map((r: any) => ({
          ...r,
          createdAt: new Date(r.createdAt),
        }));
        set({ routines });
      } else {
        // Use default routines
        set({ routines: DEFAULT_ROUTINES });
        await storage.saveRoutines(DEFAULT_ROUTINES);
      }
    } catch (error) {
      console.error('Error initializing routines:', error);
      set({ routines: DEFAULT_ROUTINES });
    } finally {
      set({ isLoading: false });
    }
  },

  addRoutine: async (routineData) => {
    const newRoutine: Routine = {
      ...routineData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    const updated = [...get().routines, newRoutine];
    set({ routines: updated });
    await storage.saveRoutines(updated);
  },

  updateRoutine: async (id: string, updates: Partial<Routine>) => {
    const updated = get().routines.map((r) =>
      r.id === id ? { ...r, ...updates } : r
    );
    set({ routines: updated });
    await storage.saveRoutines(updated);
  },

  deleteRoutine: async (id: string) => {
    const updated = get().routines.filter((r) => r.id !== id);
    set({ routines: updated });
    await storage.saveRoutines(updated);
  },

  setCurrentRoutine: (routine: Routine | null) => {
    set({ currentRoutine: routine, currentStepIndex: 0 });
  },

  setCurrentStepIndex: (index: number) => {
    set({ currentStepIndex: index });
  },

  nextStep: () => {
    const { currentRoutine, currentStepIndex } = get();
    if (!currentRoutine) return;
    if (currentStepIndex < currentRoutine.steps.length - 1) {
      set({ currentStepIndex: currentStepIndex + 1 });
    }
  },

  previousStep: () => {
    const { currentStepIndex } = get();
    if (currentStepIndex > 0) {
      set({ currentStepIndex: currentStepIndex - 1 });
    }
  },

  resetRoutine: () => {
    set({ currentRoutine: null, currentStepIndex: 0 });
  },
}));

