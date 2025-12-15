import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRoutinesStore } from '../stores/routinesStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { colors, spacing, typography, borderRadius } from '../types/theme';

export const RoutinesScreen: React.FC = () => {
  const navigation = useNavigation();
  const routines = useRoutinesStore((state) => state.routines);
  const initializeRoutines = useRoutinesStore((state) => state.initializeRoutines);
  const setCurrentRoutine = useRoutinesStore((state) => state.setCurrentRoutine);
  const deleteRoutine = useRoutinesStore((state) => state.deleteRoutine);
  const addRoutine = useRoutinesStore((state) => state.addRoutine);
  const [isCreating, setIsCreating] = useState(false);
  const [routineName, setRoutineName] = useState('');
  const [routineDesc, setRoutineDesc] = useState('');

  useEffect(() => {
    initializeRoutines();
  }, []);

  const handlePlayRoutine = (routineId: string) => {
    setCurrentRoutine(routines.find((r) => r.id === routineId) || null);
    navigation.navigate('Routines' as never, {
      screen: 'RoutinePlay',
      params: { routineId },
    } as never);
  };

  const handleViewRoutine = (routineId: string) => {
    navigation.navigate('Routines' as never, {
      screen: 'RoutineDetail',
      params: { routineId },
    } as never);
  };

  const handleCreateRoutine = async () => {
    if (!routineName.trim()) {
      Alert.alert('Error', 'Please enter a routine name');
      return;
    }
    await addRoutine({
      name: routineName,
      description: routineDesc,
      steps: [],
      color: colors.secondary,
    });
    setRoutineName('');
    setRoutineDesc('');
    setIsCreating(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Routines</Text>
          <Text style={styles.subtitle}>
            Build habits, one step at a time
          </Text>
        </View>

        <Button
          title="+ Create New Routine"
          onPress={() => setIsCreating(true)}
          variant="primary"
          style={styles.createNewButton}
        />

        {routines.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              No routines yet. Create your first routine!
            </Text>
          </Card>
        ) : (
          <View style={styles.routinesList}>
            {routines.map((routine) => (
              <Card key={routine.id} style={styles.routineCard}>
                <View
                  style={[
                    styles.routineHeader,
                    { backgroundColor: routine.color + '33' },
                  ]}
                >
                  <Text style={styles.routineIcon}>
                    {routine.steps[0]?.icon || '🔄'}
                  </Text>
                  <View style={styles.routineInfo}>
                    <Text style={styles.routineName}>{routine.name}</Text>
                    {routine.description && (
                      <Text style={styles.routineDescription}>
                        {routine.description}
                      </Text>
                    )}
                    <Text style={styles.routineSteps}>
                      {routine.steps.length} step{routine.steps.length !== 1 ? 's' : ''}
                    </Text>
                  </View>
                </View>
                <View style={styles.routineActions}>
                  <Button
                    title="View"
                    onPress={() => handleViewRoutine(routine.id)}
                    variant="outline"
                    size="small"
                    style={styles.actionButton}
                  />
                  <Button
                    title="Play"
                    onPress={() => handlePlayRoutine(routine.id)}
                    variant="primary"
                    size="small"
                    style={styles.actionButton}
                  />
                  <Button
                    title="Delete"
                    onPress={async () => {
                      await deleteRoutine(routine.id);
                    }}
                    variant="outline"
                    size="small"
                    style={styles.actionButton}
                  />
                </View>
              </Card>
            ))}
          </View>
        )}
      </ScrollView>

      <Modal visible={isCreating} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create New Routine</Text>
            <TextInput
              style={styles.input}
              placeholder="Routine name"
              placeholderTextColor={colors.textLight}
              value={routineName}
              onChangeText={setRoutineName}
            />
            <TextInput
              style={[styles.input, { marginTop: spacing.md }]}
              placeholder="Description (optional)"
              placeholderTextColor={colors.textLight}
              value={routineDesc}
              onChangeText={setRoutineDesc}
              multiline
            />
            <View style={styles.modalActions}>
              <Button
                title="Create"
                onPress={handleCreateRoutine}
                variant="primary"
                style={styles.modalButton}
              />
              <Button
                title="Cancel"
                onPress={() => {
                  setIsCreating(false);
                  setRoutineName('');
                  setRoutineDesc('');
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
  routinesList: {
    gap: spacing.md,
  },
  routineCard: {
    marginBottom: spacing.md,
  },
  routineHeader: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  routineIcon: {
    fontSize: 48,
    marginRight: spacing.md,
  },
  routineInfo: {
    flex: 1,
  },
  routineName: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  routineDescription: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  routineSteps: {
    ...typography.caption,
    color: colors.textLight,
  },
  routineActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  createButton: {
    marginTop: spacing.sm,
  },
  createNewButton: {
    marginBottom: spacing.lg,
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
  modalActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  modalButton: {
    flex: 1,
  },
});

