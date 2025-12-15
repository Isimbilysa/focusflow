import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const TASKS_KEY = '@nura:tasks';
const ROUTINES_KEY = '@nura:routines';
const PATTERNS_KEY = '@nura:patterns';
const LAST_RESET_KEY = '@nura:lastReset';

// AsyncStorage for non-sensitive data
export const storage = {
  async getTasks(): Promise<any> {
    try {
      const data = await AsyncStorage.getItem(TASKS_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting tasks:', error);
      return null;
    }
  },

  async saveTasks(tasks: any): Promise<void> {
    try {
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  },

  async getRoutines(): Promise<any> {
    try {
      const data = await AsyncStorage.getItem(ROUTINES_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting routines:', error);
      return null;
    }
  },

  async saveRoutines(routines: any): Promise<void> {
    try {
      await AsyncStorage.setItem(ROUTINES_KEY, JSON.stringify(routines));
    } catch (error) {
      console.error('Error saving routines:', error);
    }
  },

  async getPatterns(): Promise<any> {
    try {
      const data = await AsyncStorage.getItem(PATTERNS_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting patterns:', error);
      return null;
    }
  },

  async savePatterns(patterns: any): Promise<void> {
    try {
      await AsyncStorage.setItem(PATTERNS_KEY, JSON.stringify(patterns));
    } catch (error) {
      console.error('Error saving patterns:', error);
    }
  },

  async getLastReset(): Promise<Date | null> {
    try {
      const data = await AsyncStorage.getItem(LAST_RESET_KEY);
      return data ? new Date(data) : null;
    } catch (error) {
      console.error('Error getting last reset:', error);
      return null;
    }
  },

  async setLastReset(date: Date): Promise<void> {
    try {
      await AsyncStorage.setItem(LAST_RESET_KEY, date.toISOString());
    } catch (error) {
      console.error('Error setting last reset:', error);
    }
  },
};

// SecureStore for sensitive data (if needed in future)
export const secureStorage = {
  async get(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error('Error getting secure data:', error);
      return null;
    }
  },

  async set(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('Error setting secure data:', error);
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('Error removing secure data:', error);
    }
  },
};
