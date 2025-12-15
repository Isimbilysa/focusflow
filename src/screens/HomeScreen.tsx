import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTasksStore } from '../stores/tasksStore';
import { useSuggestionsStore } from '../stores/suggestionsStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { TaskItem } from '../components/TaskItem';
import { colors, spacing, typography, borderRadius } from '../types/theme';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const tasks = useTasksStore((state) => state.tasks);
  const completeTask = useTasksStore((state) => state.completeTask);
  const deleteTask = useTasksStore((state) => state.deleteTask);
  const suggestions = useSuggestionsStore((state) => state.suggestions);
  const generateSuggestions = useSuggestionsStore((state) => state.generateSuggestions);

  useEffect(() => {
    generateSuggestions();
  }, [tasks]);

  const handleSuggestion = (suggestion: any) => {
    if (suggestion.action) {
      if (suggestion.action.type === 'start_routine') {
        navigation.navigate('Routines' as never, {
          screen: 'RoutinePlay',
          params: { routineId: suggestion.action.data.routineId },
        } as never);
      } else if (suggestion.action.type === 'start_timer') {
        navigation.navigate('Timer' as never);
      }
    }
  };

  const todayTasks = tasks.filter((t) => !t.completed);
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>NURA</Text>
          <Text style={styles.subtitle}>Your ADHD-friendly assistant</Text>
        </View>

        {/* Today's Progress */}
        <Card style={styles.progressCard}>
          <Text style={styles.sectionTitle}>Today's Progress</Text>
          <Text style={styles.progressText}>
            {completedCount} of {tasks.length} tasks completed
          </Text>
        </Card>

        {/* Today's 3 Tasks */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's 3 Tasks</Text>
          {todayTasks.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                All tasks completed! 🎉
              </Text>
              <Button
                title="Add New Task"
                onPress={() => navigation.navigate('Tasks' as never)}
                variant="outline"
                style={styles.addButton}
              />
            </Card>
          ) : (
            todayTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onComplete={completeTask}
                onDelete={deleteTask}
              />
            ))
          )}
        </View>

        {/* Smart Suggestions */}
        {suggestions.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Suggestions</Text>
            {suggestions.slice(0, 3).map((suggestion) => (
              <Card
                key={suggestion.id}
                style={styles.suggestionCard}
                variant="outlined"
              >
                <Text style={styles.suggestionText}>{suggestion.message}</Text>
                {suggestion.action && (
                  <Button
                    title="Try it"
                    onPress={() => handleSuggestion(suggestion)}
                    size="small"
                    style={styles.suggestionButton}
                  />
                )}
              </Card>
            ))}
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <Button
              title="Start Focus Timer"
              onPress={() => navigation.navigate('Timer' as never)}
              variant="primary"
              style={styles.quickActionButton}
            />
            <Button
              title="View Routines"
              onPress={() => navigation.navigate('Routines' as never)}
              variant="secondary"
              style={styles.quickActionButton}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: spacing.lg,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
  },
  header: {
    marginBottom: spacing.xl,
    paddingVertical: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.primary,
    marginBottom: spacing.xs,
    fontWeight: '800',
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  progressCard: {
    backgroundColor: colors.secondary,
    marginBottom: spacing.lg,
    paddingVertical: spacing.lg,
  },
  progressText: {
    ...typography.bodyLarge,
    color: colors.surface,
    fontWeight: '700',
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    borderRadius: borderRadius.lg,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  addButton: {
    marginTop: spacing.sm,
  },
  suggestionCard: {
    marginBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  suggestionText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
    fontWeight: '500',
  },
  suggestionButton: {
    minWidth: 80,
  },
  quickActions: {
    gap: spacing.md,
  },
  quickActionButton: {
    width: '100%',
  },
});

