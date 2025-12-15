import React, { useEffect } from 'react';
import { enableScreens } from 'react-native-screens';

// Enable native screens for better performance and to register RNSScreen
enableScreens();
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { useTasksStore } from './src/stores/tasksStore';
import { useRoutinesStore } from './src/stores/routinesStore';
import { useTimerStore } from './src/stores/timerStore';
import { useSuggestionsStore } from './src/stores/suggestionsStore';
import { HomeScreen } from './src/screens/HomeScreen';
import { TasksScreen } from './src/screens/TasksScreen';
import { TimerScreen } from './src/screens/TimerScreen';
import { RoutinesScreen } from './src/screens/RoutinesScreen';
import { RoutineDetailScreen } from './src/screens/RoutineDetailScreen';
import { RoutinePlayScreen } from './src/screens/RoutinePlayScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './src/types/theme';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function RoutinesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RoutinesList" component={RoutinesScreen} />
      <Stack.Screen name="RoutineDetail" component={RoutineDetailScreen} />
      <Stack.Screen name="RoutinePlay" component={RoutinePlayScreen} />
    </Stack.Navigator>
  );
}

function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <TabIcon name="home-outline" color={color} />,
        }}
      />
      <Tab.Screen
        name="Tasks"
        component={TasksScreen}
        options={{
          tabBarLabel: 'Tasks',
          tabBarIcon: ({ color }) => <TabIcon name="checkmark-done-outline" color={color} />,
        }}
      />
      <Tab.Screen
        name="Timer"
        component={TimerScreen}
        options={{
          tabBarLabel: 'Focus',
          tabBarIcon: ({ color }) => <TabIcon name="timer-outline" color={color} />,
        }}
      />
      <Tab.Screen
        name="Routines"
        component={RoutinesStack}
        options={{
          tabBarLabel: 'Routines',
          tabBarIcon: ({ color }) => <TabIcon name="repeat-outline" color={color} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color }) => <TabIcon name="settings-outline" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const TabIcon = ({ name, color }: { name: string; color: string }) => (
  <Ionicons name={name as any} size={22} color={color} />
);

export default function App() {
  const initializeTasks = useTasksStore((state) => state.initializeTasks);
  const initializeRoutines = useRoutinesStore((state) => state.initializeRoutines);
  const initializeNotifications = useTimerStore((state) => state.initializeNotifications);
  const initializePatterns = useSuggestionsStore((state) => state.initializePatterns);

  useEffect(() => {
    // Initialize all stores
    initializeTasks();
    initializeRoutines();
    initializeNotifications();
    initializePatterns();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <NavigationContainer>
      <StatusBar style="auto" />
      <AppNavigator />
    </NavigationContainer>
    </GestureHandlerRootView>
  );
}

