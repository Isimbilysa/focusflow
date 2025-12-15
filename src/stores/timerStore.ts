import { create } from 'zustand';
import { TimerState, TimerMode } from '../types';
import * as Notifications from 'expo-notifications';
import * as Haptics from 'expo-haptics';

const TIMER_MODES: TimerMode[] = [
  { id: 'short', label: 'Quick Focus', duration: 10 },
  { id: 'medium', label: 'Deep Work', duration: 25 },
  { id: 'long', label: 'Hyperfocus', duration: 45 },
];

interface TimerStoreState extends TimerState {
  modes: TimerMode[];
  setMode: (mode: TimerMode) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  stopTimer: () => void;
  tick: () => void;
  initializeNotifications: () => Promise<void>;
}

let intervalId: NodeJS.Timeout | null = null;

export const useTimerStore = create<TimerStoreState>((set, get) => ({
  isRunning: false,
  isPaused: false,
  currentMode: TIMER_MODES[1], // Default to medium
  timeRemaining: TIMER_MODES[1].duration * 60,
  startTime: undefined,
  modes: TIMER_MODES,

  initializeNotifications: async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.warn('Notification permissions not granted');
    }
  },

  setMode: (mode: TimerMode) => {
    const { isRunning } = get();
    if (isRunning) return; // Don't change mode while running
    
    set({
      currentMode: mode,
      timeRemaining: mode.duration * 60,
    });
  },

  startTimer: async () => {
    const { currentMode, timeRemaining } = get();
    if (!currentMode || timeRemaining <= 0) return;

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    set({
      isRunning: true,
      isPaused: false,
      startTime: new Date(),
    });

    if (intervalId) clearInterval(intervalId);
    
    intervalId = setInterval(() => {
      get().tick();
    }, 1000);
  },

  pauseTimer: () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    set({ isPaused: true, isRunning: false });
  },

  resumeTimer: () => {
    const { timeRemaining } = get();
    if (timeRemaining <= 0) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    set({ isRunning: true, isPaused: false });

    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(() => {
      get().tick();
    }, 1000);
  },

  stopTimer: () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    const { currentMode } = get();
    set({
      isRunning: false,
      isPaused: false,
      timeRemaining: currentMode ? currentMode.duration * 60 : 0,
      startTime: undefined,
    });
  },

  tick: async () => {
    const { timeRemaining, currentMode } = get();
    
    if (timeRemaining <= 1) {
      // Timer finished
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Send notification
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Focus Time Complete! 🎉',
          body: `Your ${currentMode?.label || 'focus'} session is done. Great job!`,
          sound: true,
        },
        trigger: null,
      });

      set({
        isRunning: false,
        isPaused: false,
        timeRemaining: 0,
      });
    } else {
      set({ timeRemaining: timeRemaining - 1 });
    }
  },
}));

