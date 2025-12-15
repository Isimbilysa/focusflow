import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Task } from '../types';
import { colors, spacing, borderRadius, typography } from '../types/theme';
import { Card } from './Card';

import { MaterialIcons } from '@expo/vector-icons';

interface TaskItemProps {
  task: Task;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (task: Task) => void;
}

const SWIPE_THRESHOLD = 100;

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onComplete,
  onDelete,
}) => {
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
    })
    .onEnd((e) => {
      if (e.translationX > SWIPE_THRESHOLD) {
        // Swipe right to complete
        translateX.value = withSpring(300);
        opacity.value = withTiming(0, { duration: 300 }, () => {
          runOnJS(onComplete)(task.id);
        });
      } else if (e.translationX < -SWIPE_THRESHOLD) {
        // Swipe left to delete
        translateX.value = withSpring(-300);
        opacity.value = withTiming(0, { duration: 300 }, () => {
          runOnJS(onDelete)(task.id);
        });
      } else {
        // Spring back
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  const checkmarkStyle = useAnimatedStyle(() => ({
    opacity: translateX.value > 50 ? translateX.value / SWIPE_THRESHOLD : 0,
  }));

  const deleteStyle = useAnimatedStyle(() => ({
    opacity: translateX.value < -50 ? Math.abs(translateX.value) / SWIPE_THRESHOLD : 0,
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={animatedStyle}>
        <Card variant="outlined" style={styles.taskCard}>
          <View style={styles.taskContent}>
            <View style={[styles.checkbox, task.completed && styles.checkboxCompleted]}>
              {task.completed && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text
              style={[
                styles.taskText,
                task.completed && styles.taskTextCompleted,
              ]}
            >
              {task.text}
            </Text>
            {/** Edit button */}
            <TouchableOpacity onPress={() => onEdit && onEdit(task)} style={styles.editButton}>
              <MaterialIcons name="edit" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
          <Animated.View style={[styles.swipeIndicator, styles.swipeRight, checkmarkStyle]}>
            <Text style={styles.swipeText}>✓ Done</Text>
          </Animated.View>
          <Animated.View style={[styles.swipeIndicator, styles.swipeLeft, deleteStyle]}>
            <Text style={styles.swipeText}>✕ Delete</Text>
          </Animated.View>
        </Card>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  taskCard: {
    marginVertical: spacing.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: borderRadius.sm,
    borderWidth: 2.5,
    borderColor: colors.secondary,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  checkmark: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },
  taskText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
    fontWeight: '500',
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  swipeIndicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
  },
  swipeRight: {
    right: 0,
    backgroundColor: colors.success,
  },
  swipeLeft: {
    left: 0,
    backgroundColor: colors.error,
  },
  swipeText: {
    color: colors.surface,
    ...typography.body,
    fontWeight: '700',
  },
  editButton: {
    marginLeft: spacing.sm,
    padding: 6,
    borderRadius: 8,
  },
});

