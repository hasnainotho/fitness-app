import { useLocalSearchParams, useRouter } from 'expo-router'
import React, { useMemo, useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { useExerciseContext } from '../context/exercise-context'
import { colors } from '../theme/colors'

export default function ExerciseSteps() {
  const { exerciseId } = useLocalSearchParams()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { exercises } = useExerciseContext()
  const [currentStep, setCurrentStep] = useState(0)

  const targetExercise = exercises.find((exercise) => String(exercise.exerciseId) === String(exerciseId))
  const instructions = useMemo(() => targetExercise?.instructions ?? [], [targetExercise])
  const isLastStep = currentStep === instructions.length - 1

  const formatStepText = (step: string) => step.replace(/^Step:\s*\d+\s*/i, '').trim()

  const onNext = () => {
    if (!instructions.length) {
      return
    }

    if (isLastStep) {
      router.push('/exerciseComplete')
      return
    }

    setCurrentStep((prev) => prev + 1)
  }

  const onPrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  if (!targetExercise) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Exercise not found.</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[styles.contentContainer, { paddingBottom: insets.bottom + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>{targetExercise.name} - Steps</Text>
        <Text style={styles.subtitle}>Showing steps in progress and completed only.</Text>

        {instructions
          .filter((_, index) => index <= currentStep)
          .map((step, index) => {
            const isCompleted = index < currentStep
            const isCurrent = index === currentStep

            return (
              <View
                key={index}
                style={[
                  styles.stepItem,
                  isCompleted && styles.stepItemCompleted,
                  isCurrent && styles.stepItemCurrent,
                ]}
              >
                <Text
                  style={[
                    styles.stepIndex,
                    isCompleted && styles.stepIndexCompleted,
                    isCurrent && styles.stepIndexCurrent,
                  ]}
                >
                  Step {index + 1}
                </Text>
                <Text
                  style={[
                    styles.stepText,
                    isCompleted && styles.stepTextCompleted,
                    isCurrent && styles.stepTextCurrent,
                  ]}
                >
                  {formatStepText(step)}
                </Text>
              </View>
            )
          })}

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.secondaryButton, currentStep === 0 && styles.disabledButton]}
            onPress={onPrevious}
            disabled={currentStep === 0}
          >
            <Text style={[styles.secondaryButtonText, currentStep === 0 && styles.disabledButtonText]}>Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryButton} onPress={onNext}>
            <Text style={styles.primaryButtonText}>{isLastStep ? 'Complete' : 'Next Step'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  stepItem: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  stepItemCompleted: {
    borderColor: colors.successBorder,
    backgroundColor: colors.successBackground,
  },
  stepItemCurrent: {
    borderColor: colors.primaryLight,
    backgroundColor: '#FFF2E8',
  },
  stepIndex: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    marginBottom: 2,
  },
  stepIndexCompleted: {
    color: colors.successText,
  },
  stepIndexCurrent: {
    color: colors.primaryDark,
  },
  stepText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  stepTextCompleted: {
    color: colors.successText,
  },
  stepTextCurrent: {
    color: colors.primaryDark,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 12,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: colors.surfaceAlt,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  disabledButton: {
    backgroundColor: '#F3D8C0',
  },
  disabledButtonText: {
    color: '#B58D6E',
  },
})
