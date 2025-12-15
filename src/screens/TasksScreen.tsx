import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useTasksStore } from '../stores/tasksStore';
import { TaskItem } from '../components/TaskItem';
import { VoiceButton } from '../components/VoiceButton';
import { Card } from '../components/Card';
import { colors, spacing, typography, borderRadius } from '../types/theme';

export const TasksScreen: React.FC = () => {
  const tasks = useTasksStore((state) => state.tasks);
  const addTask = useTasksStore((state) => state.addTask);
  const completeTask = useTasksStore((state) => state.completeTask);
  const deleteTask = useTasksStore((state) => state.deleteTask);
  const updateTask = useTasksStore((state) => (state as any).updateTask);
  const [taskText, setTaskText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddTask = async () => {
    if (!taskText.trim()) {
      Alert.alert('Error', 'Please enter a task');
      return;
    }

    if (tasks.length >= 3) {
      Alert.alert(
        'Limit Reached',
        'You can only have 3 tasks per day. Complete or delete a task first.'
      );
      return;
    }

    if (editingId) {
      await updateTask(editingId, { text: taskText.trim() });
      setEditingId(null);
    } else {
      await addTask(taskText);
    }
    setTaskText('');
  };

  const handleEdit = (task: any) => {
    setEditingId(task.id);
    setTaskText(task.text);
  };

  const handleVoiceTranscript = async (text: string) => {
    if (tasks.length >= 3) {
      Alert.alert(
        'Limit Reached',
        'You can only have 3 tasks per day. Complete or delete a task first.'
      );
      return;
    }
    // Set the transcribed text in the input field for review/editing
    setTaskText(text);
  };

  const allTasks = tasks;
  const completedTasks = tasks.filter((t) => t.completed);
  const activeTasks = tasks.filter((t) => !t.completed);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Today's 3 Tasks</Text>
            <Text style={styles.subtitle}>
              {activeTasks.length} remaining, {completedTasks.length} completed
            </Text>
          </View>

          {/* Active Tasks */}
          {activeTasks.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Active Tasks</Text>
              {activeTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onComplete={completeTask}
                  onDelete={deleteTask}
                  onEdit={handleEdit}
                />
              ))}
            </View>
          )}

          {/* Completed Tasks */}
          {completedTasks.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Completed</Text>
              {completedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onComplete={completeTask}
                  onDelete={deleteTask}
                  onEdit={handleEdit}
                />
              ))}
            </View>
          )}

          {/* Empty State */}
          {allTasks.length === 0 && (
            <Card style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                No tasks yet. Add your first task below!
              </Text>
            </Card>
          )}

          {/* Add Task Section */}
          {activeTasks.length < 3 && (
            <View style={styles.addSection}>
              <Text style={styles.sectionTitle}>Add New Task</Text>
              <Card variant="outlined" style={styles.inputCard}>
                <TextInput
                  style={styles.input}
                  placeholder="What do you want to focus on?"
                  value={taskText}
                  onChangeText={setTaskText}
                  multiline
                  maxLength={200}
                  placeholderTextColor={colors.textLight}
                />
                <View style={styles.buttonRow}>
                  <VoiceButton
                    onTranscript={handleVoiceTranscript}
                    disabled={activeTasks.length >= 3}
                  />
                  <TouchableOpacity
                    style={styles.addButtonContainer}
                    onPress={handleAddTask}
                  >
                    <Text style={styles.addButton}>
                      Add Task
                    </Text>
                  </TouchableOpacity>
                </View>
              </Card>
            </View>
          )}

          {activeTasks.length >= 3 && (
            <Card style={styles.limitCard}>
              <Text style={styles.limitText}>
                ✨ You've reached your daily limit of 3 tasks. Complete or delete a task to add more.
              </Text>
            </Card>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: spacing.lg,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h1,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  addSection: {
    marginTop: spacing.lg,
  },
  inputCard: {
    padding: spacing.md,
  },
  input: {
    ...typography.body,
    color: colors.text,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    minHeight: 80,
    textAlignVertical: 'top',
    backgroundColor: colors.background,
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  addButtonContainer: {
    flex: 1,
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.md,
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addButton: {
    ...typography.bodyLarge,
    color: colors.surface,
    fontWeight: '700',
  },
  limitCard: {
    backgroundColor: colors.secondary,
    marginTop: spacing.md,
    paddingVertical: spacing.lg,
  },
  limitText: {
    ...typography.body,
    color: colors.surface,
    textAlign: 'center',
    fontWeight: '600',
  },
});

