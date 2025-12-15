import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useRoutinesStore } from '../stores/routinesStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useState } from 'react';
import { colors, spacing, typography, borderRadius } from '../types/theme';

const STEP_ICONS = ['⏰', '🧘', '📝', '🏃', '💧', '🍎', '😴', '🧼', '📞', '✅', '💪', '🎵'];

export const RoutineDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { routineId } = route.params as { routineId: string };
  const routines = useRoutinesStore((state) => state.routines);
  const updateRoutine = useRoutinesStore((state) => state.updateRoutine);
  const deleteRoutine = useRoutinesStore((state) => state.deleteRoutine);
  const routine = routines.find((r) => r.id === routineId);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(routine?.name || '');
  const [description, setDescription] = useState(routine?.description || '');
  const [isAddingStep, setIsAddingStep] = useState(false);
  const [stepTitle, setStepTitle] = useState('');
  const [stepDesc, setStepDesc] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(STEP_ICONS[0]);

  if (!routine) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Routine not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const sortedSteps = [...routine.steps].sort((a, b) => a.order - b.order);

  const handleAddStep = async () => {
    if (!stepTitle.trim()) {
      Alert.alert('Error', 'Please enter a step title');
      return;
    }
    const newStep = {
      id: `step_${Date.now()}`,
      title: stepTitle,
      description: stepDesc,
      icon: selectedIcon,
      color: colors.secondary,
      order: sortedSteps.length,
    };
    await updateRoutine(routineId, {
      steps: [...routine.steps, newStep],
    });
    setStepTitle('');
    setStepDesc('');
    setSelectedIcon(STEP_ICONS[0]);
    setIsAddingStep(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          {!isEditing ? (
            <>
              <Text style={styles.title}>{routine.name}</Text>
              {routine.description && (
                <Text style={styles.subtitle}>{routine.description}</Text>
              )}
            </>
          ) : (
            <>
              <TextInput
                style={styles.editInput}
                value={name}
                onChangeText={setName}
                placeholder="Routine name"
                placeholderTextColor={colors.textLight}
              />
              <TextInput
                style={[styles.editInput, { marginTop: spacing.sm }]}
                value={description}
                onChangeText={setDescription}
                placeholder="Description"
                placeholderTextColor={colors.textLight}
                multiline
              />
            </>
          )}
        </View>

        <View style={styles.stepsContainer}>
          <Text style={styles.sectionTitle}>Steps</Text>
          {sortedSteps.length === 0 ? (
            <Text style={styles.emptySteps}>No steps yet. Add your first step!</Text>
          ) : (
            sortedSteps.map((step, index) => (
              <Card
                key={step.id}
                style={[
                  styles.stepCard,
                  { borderLeftColor: step.color, borderLeftWidth: 4 },
                ]}
              >
                <View style={styles.stepHeader}>
                  <Text style={styles.stepIcon}>{step.icon}</Text>
                  <View style={styles.stepInfo}>
                    <Text style={styles.stepNumber}>Step {index + 1}</Text>
                    <Text style={styles.stepTitle}>{step.title}</Text>
                    {step.description && (
                      <Text style={styles.stepDescription}>{step.description}</Text>
                    )}
                  </View>
                </View>
              </Card>
            ))
          )}
          <Button
            title="+ Add Step"
            onPress={() => setIsAddingStep(true)}
            variant="outline"
            style={styles.addStepButton}
          />
        </View>

        <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.md }}>
          {!isEditing ? (
            <>
              <Button
                title="Start Routine"
                onPress={() => {
                  navigation.navigate('Routines' as never, {
                    screen: 'RoutinePlay',
                    params: { routineId },
                  } as never);
                }}
                variant="primary"
                size="large"
                style={styles.startButton}
              />
              <Button
                title="Edit"
                onPress={() => setIsEditing(true)}
                variant="outline"
                size="large"
                style={styles.startButton}
              />
              <Button
                title="Delete"
                onPress={async () => {
                  await deleteRoutine(routineId);
                  navigation.goBack();
                }}
                variant="outline"
                size="large"
                style={styles.startButton}
              />
            </>
          ) : (
            <>
              <Button
                title="Save"
                onPress={async () => {
                  await updateRoutine(routineId, { name, description });
                  setIsEditing(false);
                }}
                variant="primary"
                size="large"
                style={styles.startButton}
              />
              <Button
                title="Cancel"
                onPress={() => {
                  setIsEditing(false);
                  setName(routine.name);
                  setDescription(routine.description || '');
                }}
                variant="outline"
                size="large"
                style={styles.startButton}
              />
            </>
          )}
        </View>
      </ScrollView>

      <Modal visible={isAddingStep} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Step</Text>
            <TextInput
              style={styles.input}
              placeholder="Step title"
              placeholderTextColor={colors.textLight}
              value={stepTitle}
              onChangeText={setStepTitle}
            />
            <TextInput
              style={[styles.input, { marginTop: spacing.md }]}
              placeholder="Description (optional)"
              placeholderTextColor={colors.textLight}
              value={stepDesc}
              onChangeText={setStepDesc}
              multiline
            />
            <Text style={styles.iconLabel}>Choose an icon:</Text>
            <View style={styles.iconGrid}>
              {STEP_ICONS.map((icon) => (
                <Button
                  key={icon}
                  title={icon}
                  onPress={() => setSelectedIcon(icon)}
                  variant={selectedIcon === icon ? 'primary' : 'outline'}
                  style={styles.iconButton}
                />
              ))}
            </View>
            <View style={styles.modalActions}>
              <Button
                title="Add"
                onPress={handleAddStep}
                variant="primary"
                style={styles.modalButton}
              />
              <Button
                title="Cancel"
                onPress={() => {
                  setIsAddingStep(false);
                  setStepTitle('');
                  setStepDesc('');
                  setSelectedIcon(STEP_ICONS[0]);
                }}
                variant="outline"
                style={styles.modalButton}
              />
            </View>
          </Card>
        </View>
      </Modal>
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
  stepsContainer: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  stepCard: {
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  stepInfo: {
    flex: 1,
  },
  stepNumber: {
    ...typography.caption,
    color: colors.textLight,
    marginBottom: spacing.xs,
  },
  stepTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  stepDescription: {
    ...typography.body,
    color: colors.textSecondary,
  },
  startButton: {
    marginTop: spacing.md,
  },
  editInput: {
    ...typography.body,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    color: colors.text,
    marginBottom: spacing.sm,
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
  emptySteps: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  addStepButton: {
    marginTop: spacing.md,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: spacing.md,
  },
  modalContent: {
    width: '90%',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  modalTitle: {
    ...typography.h2,
    color: colors.primary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    ...typography.body,
  },
  iconLabel: {
    ...typography.body,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  iconButton: {
    width: '22%',
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  modalButton: {
    flex: 1,
  },
});

