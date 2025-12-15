import { isToday, isYesterday, startOfDay, differenceInDays } from 'date-fns';

export const isSameDay = (date1: Date, date2: Date): boolean => {
  return isToday(date1) && isToday(date2);
};

export const shouldResetTasks = (lastReset: Date | null): boolean => {
  if (!lastReset) return true;
  const today = startOfDay(new Date());
  const lastResetDay = startOfDay(lastReset);
  return differenceInDays(today, lastResetDay) > 0;
};

export const getTimeOfDay = (): 'morning' | 'afternoon' | 'evening' => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  return 'evening';
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

