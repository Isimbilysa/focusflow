import { create } from 'zustand';
import { Task } from '../types';
import { storage } from '../utils/storage';
import { shouldResetTasks } from '../utils/dateUtils';
import { startOfDay } from 'date-fns';

interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  initializeTasks: () => Promise<void>;
  addTask: (text: string) => Promise<void>;
  completeTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  resetDailyTasks: () => Promise<void>;
  getTodayTasks: () => Task[];
}

const MAX_TASKS = 3;

export const useTasksStore = create<TasksState>((set, get) => ({
  tasks: [],
  isLoading: false,

  initializeTasks: async () => {
    set({ isLoading: true });
    try {
      const lastReset = await storage.getLastReset();
      
      if (shouldResetTasks(lastReset)) {
        await get().resetDailyTasks();
      } else {
        const saved = await storage.getTasks();
        if (saved) {
          const tasks = saved.map((t: any) => ({
            ...t,
            createdAt: new Date(t.createdAt),
            completedAt: t.completedAt ? new Date(t.completedAt) : undefined,
          }));
          set({ tasks });
        }
      }
    } catch (error) {
      console.error('Error initializing tasks:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  addTask: async (text: string) => {
    const { tasks } = get();
    if (tasks.length >= MAX_TASKS) {
      return; // Don't add if already at max
    }

    const newTask: Task = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    };

    const updatedTasks = [...tasks, newTask];
    set({ tasks: updatedTasks });
    await storage.saveTasks(updatedTasks);
  },

  completeTask: async (id: string) => {
    const { tasks } = get();
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: true, completedAt: new Date() }
        : task
    );
    set({ tasks: updatedTasks });
    await storage.saveTasks(updatedTasks);
  },

  deleteTask: async (id: string) => {
    const { tasks } = get();
    const updatedTasks = tasks.filter((task) => task.id !== id);
    set({ tasks: updatedTasks });
    await storage.saveTasks(updatedTasks);
  },

  updateTask: async (id: string, updates: Partial<Task>) => {
    const { tasks } = get();
    const updatedTasks = tasks.map((t) => (t.id === id ? { ...t, ...updates } : t));
    set({ tasks: updatedTasks });
    await storage.saveTasks(updatedTasks);
  },

  resetDailyTasks: async () => {
    set({ tasks: [] });
    await storage.saveTasks([]);
    await storage.setLastReset(startOfDay(new Date()));
  },

  getTodayTasks: () => {
    return get().tasks;
  },
}));

