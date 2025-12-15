import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useTasksStore } from '../stores/tasksStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { colors, spacing, typography } from '../types/theme';

export const SettingsScreen: React.FC = () => {
  const resetDailyTasks = useTasksStore((state) => state.resetDailyTasks);

  const handleResetTasks = () => {
    Alert.alert(
      'Reset Daily Tasks',
      'Are you sure you want to reset all tasks for today? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetDailyTasks();
            Alert.alert('Success', 'Tasks have been reset for today.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Manage your NURA preferences</Text>
        </View>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Tasks</Text>
          <Button
            title="Reset Today's Tasks"
            onPress={handleResetTasks}
            variant="outline"
            size="medium"
            style={styles.settingButton}
          />
          <Text style={styles.settingDescription}>
            Clear all tasks for today and start fresh. Tasks reset automatically at midnight.
          </Text>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.aboutText}>
            FocusFlow v1.0.0{'\n'}
            An ADHD-friendly productivity assistant
          </Text>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          <Text style={styles.featureText}>
            • Today's 3 Tasks{'\n'}
            • Voice-to-Task{'\n'}
            • Hyperfocus Timer{'\n'}
            • Visual Routine Builder{'\n'}
            • Smart Suggestions
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  settingButton: {
    marginBottom: spacing.sm,
  },
  settingDescription: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  aboutText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  featureText: {
    ...typography.body,
    color: colors.text,
    lineHeight: 28,
  },
});

