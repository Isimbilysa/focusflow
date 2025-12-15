export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
}

export interface TimerMode {
  id: string;
  label: string;
  duration: number; // in minutes
}

export interface TimerState {
  isRunning: boolean;
  isPaused: boolean;
  currentMode: TimerMode | null;
  timeRemaining: number; // in seconds
  startTime?: Date;
}

export interface RoutineStep {
  id: string;
  title: string;
  description?: string;
  icon: string;
  color: string;
  order: number;
}

export interface Routine {
  id: string;
  name: string;
  description?: string;
  steps: RoutineStep[];
  color: string;
  createdAt: Date;
}

export interface Suggestion {
  id: string;
  type: 'morning' | 'evening' | 'incomplete' | 'pattern';
  message: string;
  action?: {
    type: 'add_task' | 'start_routine' | 'start_timer';
    data?: any;
  };
  priority: number;
}

export interface UserPattern {
  taskId?: string;
  routineId?: string;
  skippedCount: number;
  lastSkipped?: Date;
}

export type RootStackParamList = {
  Home: undefined;
  Tasks: undefined;
  Timer: undefined;
  Routines: undefined;
  RoutineDetail: { routineId: string };
  RoutinePlay: { routineId: string };
  Settings: undefined;
};

