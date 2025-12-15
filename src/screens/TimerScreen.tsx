import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useTimerStore } from '../stores/timerStore';
import { TimerCircle } from '../components/TimerCircle';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { colors, spacing, typography, borderRadius } from '../types/theme';

export const TimerScreen: React.FC = () => {
  const {
    currentMode,
    timeRemaining,
    isRunning,
    isPaused,
    modes,
    setMode,
    startTimer,
    pauseTimer,
    resumeTimer,
    stopTimer,
    initializeNotifications,
  } = useTimerStore();

  useEffect(() => {
    initializeNotifications();
  }, []);

  const totalSeconds = currentMode ? currentMode.duration * 60 : 0;
  const progress = totalSeconds > 0 ? timeRemaining / totalSeconds : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Hyperfocus Timer</Text>
          <Text style={styles.subtitle}>Choose your focus duration</Text>
        </View>

        {/* Mode Selection */}
        {!isRunning && !isPaused && (
          <View style={styles.modeContainer}>
            {modes.map((mode) => (
              <TouchableOpacity
                key={mode.id}
                style={[
                  styles.modeButton,
                  currentMode?.id === mode.id && styles.modeButtonActive,
                ]}
                onPress={() => setMode(mode)}
              >
                <Text
                  style={[
                    styles.modeLabel,
                    currentMode?.id === mode.id && styles.modeLabelActive,
                  ]}
                >
                  {mode.label}
                </Text>
                <Text
                  style={[
                    styles.modeDuration,
                    currentMode?.id === mode.id && styles.modeDurationActive,
                  ]}
                >
                  {mode.duration} min
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Timer Circle */}
        <View style={styles.timerContainer}>
          <TimerCircle
            totalSeconds={totalSeconds}
            remainingSeconds={timeRemaining}
            size={250}
            strokeWidth={16}
          />
        </View>

        {/* Timer Controls */}
        <View style={styles.controls}>
          {!isRunning && !isPaused && (
            <Button
              title="Start Focus"
              onPress={startTimer}
              variant="primary"
              size="large"
              disabled={!currentMode || timeRemaining <= 0}
            />
          )}

          {isRunning && (
            <View style={styles.controlRow}>
              <Button
                title="Pause"
                onPress={pauseTimer}
                variant="outline"
                size="large"
                style={styles.controlButton}
              />
              <Button
                title="Stop"
                onPress={stopTimer}
                variant="secondary"
                size="large"
                style={styles.controlButton}
              />
            </View>
          )}

          {isPaused && (
            <View style={styles.controlRow}>
              <Button
                title="Resume"
                onPress={resumeTimer}
                variant="primary"
                size="large"
                style={styles.controlButton}
              />
              <Button
                title="Stop"
                onPress={stopTimer}
                variant="outline"
                size="large"
                style={styles.controlButton}
              />
            </View>
          )}
        </View>

        {/* Status Card */}
        {(isRunning || isPaused) && (
          <Card style={styles.statusCard}>
            <Text style={styles.statusText}>
              {isRunning
                ? '🎯 Stay focused! You got this.'
                : '⏸️ Timer paused. Resume when ready.'}
            </Text>
          </Card>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: spacing.lg,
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
  modeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: spacing.xl,
    gap: spacing.md,
  },
  modeButton: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.secondary,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  modeButtonActive: {
    borderColor: colors.secondary,
    backgroundColor: colors.secondary,
  },
  modeLabel: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    fontWeight: '500',
  },
  modeLabelActive: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '700',
  },
  modeDuration: {
    ...typography.h3,
    color: colors.text,
    fontWeight: '600',
  },
  modeDurationActive: {
    ...typography.h3,
    color: colors.surface,
    fontWeight: '700',
  },
  timerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  controls: {
    marginBottom: spacing.xl,
  },
  controlRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  controlButton: {
    flex: 1,
  },
  statusCard: {
    backgroundColor: colors.secondary,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  statusText: {
    ...typography.body,
    color: colors.surface,
    textAlign: 'center',
    fontWeight: '600',
  },
});

