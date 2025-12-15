import { create } from 'zustand';
import { Suggestion, UserPattern } from '../types';
import { useTasksStore } from './tasksStore';
import { useRoutinesStore } from './routinesStore';
import { getTimeOfDay } from '../utils/dateUtils';
import { storage } from '../utils/storage';

interface SuggestionsState {
  suggestions: Suggestion[];
  patterns: UserPattern[];
  isLoading: boolean;
  generateSuggestions: () => Promise<void>;
  initializePatterns: () => Promise<void>;
  recordSkipped: (taskId?: string, routineId?: string) => Promise<void>;
}

export const useSuggestionsStore = create<SuggestionsState>((set, get) => ({
  suggestions: [],
  patterns: [],
  isLoading: false,

  initializePatterns: async () => {
    try {
      const saved = await storage.getPatterns();
      if (saved) {
        set({ patterns: saved });
      }
    } catch (error) {
      console.error('Error initializing patterns:', error);
    }
  },

  recordSkipped: async (taskId?: string, routineId?: string) => {
    const { patterns } = get();
    const existing = patterns.find(
      (p) => (taskId && p.taskId === taskId) || (routineId && p.routineId === routineId)
    );

    if (existing) {
      const updated = patterns.map((p) =>
        p === existing
          ? { ...p, skippedCount: p.skippedCount + 1, lastSkipped: new Date() }
          : p
      );
      set({ patterns: updated });
      await storage.savePatterns(updated);
    } else {
      const newPattern: UserPattern = {
        taskId,
        routineId,
        skippedCount: 1,
        lastSkipped: new Date(),
      };
      const updated = [...patterns, newPattern];
      set({ patterns: updated });
      await storage.savePatterns(updated);
    }
  },

  generateSuggestions: async () => {
    set({ isLoading: true });
    try {
      const suggestions: Suggestion[] = [];
      const timeOfDay = getTimeOfDay();
      const tasks = useTasksStore.getState().tasks;
      const routines = useRoutinesStore.getState().routines;
      const { patterns } = get();

      // Time-based suggestions
      if (timeOfDay === 'morning') {
        const morningRoutine = routines.find((r) => r.name.toLowerCase().includes('morning'));
        if (morningRoutine) {
          suggestions.push({
            id: 's1',
            type: 'morning',
            message: `Start your ${morningRoutine.name}?`,
            action: {
              type: 'start_routine',
              data: { routineId: morningRoutine.id },
            },
            priority: 3,
          });
        }
      } else if (timeOfDay === 'evening') {
        const nightRoutine = routines.find((r) => r.name.toLowerCase().includes('night'));
        if (nightRoutine) {
          suggestions.push({
            id: 's2',
            type: 'evening',
            message: `Time for your ${nightRoutine.name}?`,
            action: {
              type: 'start_routine',
              data: { routineId: nightRoutine.id },
            },
            priority: 3,
          });
        }
      }

      // Incomplete tasks suggestions
      const incompleteTasks = tasks.filter((t) => !t.completed);
      if (incompleteTasks.length > 0 && tasks.length < 3) {
        suggestions.push({
          id: 's3',
          type: 'incomplete',
          message: `You have ${incompleteTasks.length} incomplete task${incompleteTasks.length > 1 ? 's' : ''} from today`,
          priority: 2,
        });
      }

      // Pattern-based suggestions (tasks/routines that are often skipped)
      const frequentlySkipped = patterns
        .filter((p) => p.skippedCount >= 3)
        .sort((a, b) => b.skippedCount - a.skippedCount)
        .slice(0, 2);

      frequentlySkipped.forEach((pattern, index) => {
        if (pattern.routineId) {
          const routine = routines.find((r) => r.id === pattern.routineId);
          if (routine) {
            suggestions.push({
              id: `pattern-${index}`,
              type: 'pattern',
              message: `You've been skipping ${routine.name}. Want to try it today?`,
              action: {
                type: 'start_routine',
                data: { routineId: routine.id },
              },
              priority: 1,
            });
          }
        }
      });

      // Sort by priority
      suggestions.sort((a, b) => b.priority - a.priority);
      set({ suggestions });
    } catch (error) {
      console.error('Error generating suggestions:', error);
    } finally {
      set({ isLoading: false });
    }
  },
}));

