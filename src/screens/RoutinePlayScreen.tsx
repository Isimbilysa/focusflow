import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useRoutinesStore } from '../stores/routinesStore';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { colors, spacing, typography, borderRadius } from '../types/theme';

export const RoutinePlayScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { routineId } = route.params as { routineId: string };
  const routines = useRoutinesStore((state) => state.routines);
  const currentStepIndex = useRoutinesStore((state) => state.currentStepIndex);
  const setCurrentRoutine = useRoutinesStore((state) => state.setCurrentRoutine);
  const nextStep = useRoutinesStore((state) => state.nextStep);
  const previousStep = useRoutinesStore((state) => state.previousStep);
  const resetRoutine = useRoutinesStore((state) => state.resetRoutine);

  const routine = routines.find((r) => r.id === routineId);
  const sortedSteps = routine
    ? [...routine.steps].sort((a, b) => a.order - b.order)
    : [];
  const currentStep = sortedSteps[currentStepIndex];

  useEffect(() => {
    if (routine) {
      setCurrentRoutine(routine);
    }
    return () => {
      resetRoutine();
    };
  }, [routineId]);

  if (!routine || !currentStep) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Routine not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === sortedSteps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      // Routine complete
      resetRoutine();
      navigation.goBack();
    } else {
      nextStep();
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      previousStep();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            Step {currentStepIndex + 1} of {sortedSteps.length}
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${((currentStepIndex + 1) / sortedSteps.length) * 100}%`,
                  backgroundColor: currentStep.color,
                },
              ]}
            />
          </View>
        </View>

        {/* Current Step Display */}
        <View style={styles.stepContainer}>
          <Card
            style={[
              styles.stepCard,
              { backgroundColor: currentStep.color + '15' },
            ]}
          >
            <Text style={styles.stepIcon}>{currentStep.icon}</Text>
            <Text style={styles.stepTitle}>{currentStep.title}</Text>
            {currentStep.description && (
              <Text style={styles.stepDescription}>
                {currentStep.description}
              </Text>
            )}
          </Card>
        </View>

        {/* Navigation Controls */}
        <View style={styles.controls}>
          <Button
            title="Previous"
            onPress={handlePrevious}
            variant="outline"
            size="large"
            disabled={isFirstStep}
            style={styles.controlButton}
          />
          <Button
            title={isLastStep ? 'Complete' : 'Next'}
            onPress={handleNext}
            variant="primary"
            size="large"
            style={styles.controlButton}
          />
        </View>

        {/* Skip Button */}
        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => {
            resetRoutine();
            navigation.goBack();
          }}
        >
          <Text style={styles.skipText}>Skip Routine</Text>
        </TouchableOpacity>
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
  progressContainer: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  progressText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCard: {
    width: '100%',
    padding: spacing.xl,
    alignItems: 'center',
    minHeight: 300,
    justifyContent: 'center',
  },
  stepIcon: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  stepTitle: {
    ...typography.h1,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  stepDescription: {
    ...typography.bodyLarge,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  controlButton: {
    flex: 1,
  },
  skipButton: {
    padding: spacing.md,
    alignItems: 'center',
  },
  skipText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...typography.body,
    color: colors.error,
  },
});

