import { useLocalSearchParams, useRouter } from 'expo-router'
import React from 'react'
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { useExerciseContext } from '../context/exercise-context'
import { colors } from '../theme/colors'

export default function ExerciseDetail()
{
    const { exerciseId } = useLocalSearchParams()
    const insets = useSafeAreaInsets()
    const router = useRouter()
    const data = useExerciseContext()

    const targetExercise = data.exercises.find((exercise) => String(exercise.exerciseId) === String(exerciseId))
    const instructions = targetExercise?.instructions ?? []
    const formatStepText = (step: string) => step.replace(/^Step:\s*\d+\s*/i, '').trim()

    if (!targetExercise) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.emptyState}>
                    <Text style={styles.noImageText}>Exercise not found.</Text>
                </View>
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.safeArea}>
        <ScrollView
            style={styles.container}
            contentContainerStyle={[styles.contentContainer, { paddingBottom: insets.bottom + 140 }]}
            showsVerticalScrollIndicator={false}
        >
            {targetExercise?.gifUrl ? (
                <View>
                    <Image
                        source={{ uri: targetExercise.gifUrl }}
                        style={styles.image}
                        resizeMode="cover"
                        onLoad={() => console.log('react-native Image loaded successfully')}
                        onError={(error) => console.log('react-native Image failed:', error.nativeEvent)}
                    />
                </View>
            ) : (
                <Text style={styles.noImageText}>No image available</Text>
            )}
            <Text style={styles.title}>{targetExercise?.name}</Text>
            <Text style={styles.description}>{targetExercise?.description}</Text>
            <Text style={styles.section}>Body Parts:</Text>
                {targetExercise?.bodyParts.map((item, index) => (
                    <Text key={index} style={styles.tag}>{item}</Text>
                ))}
            <Text style={styles.section}>Equipments:</Text>
                {targetExercise?.equipments.map((item, index) => (
                    <Text key={index} style={styles.tag}>{item}</Text>
                ))}
            <Text style={styles.section}>Target Muscle:</Text>
                {targetExercise?.targetMuscles.map((item, index) => (
                    <Text key={index} style={styles.tag}>{item}</Text>
                ))}
            <Text style={styles.section}>Secondary Muscle:</Text>
                {targetExercise?.secondaryMuscles.map((item, index) => (
                    <Text key={index} style={styles.tag}>{item}</Text>
                ))}
            <Text style={styles.section}>Instructions:</Text>
                <View style={styles.stepCard}>
                    {instructions.map((step, index) => (
                        <View key={index} style={styles.stepItem}>
                            <Text style={styles.stepIndex}>Step {index + 1}</Text>
                            <Text style={styles.step}>{formatStepText(step)}</Text>
                        </View>
                    ))}

                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() => router.push({ pathname: '/exerciseSteps', params: { exerciseId: String(exerciseId) } })}
                    >
                        <Text style={styles.primaryButtonText}>Start Step Mode</Text>
                    </TouchableOpacity>
                </View>

        </ScrollView>
        </SafeAreaView>
    )
}

const screenWidth = Dimensions.get('window').width

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    contentContainer: {
        padding: 15,
    },
    image: {
        width: screenWidth - 30,
        height: 250,
        marginBottom: 20,
        borderRadius: 15
    },
    noImageText: {
        fontSize: 16,
        color: colors.textMuted,
        textAlign: 'center',
        marginVertical: 20
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 10
    },
    description: {
        marginBottom: 15,
        color: colors.textSecondary,
        lineHeight: 21,
    },
    section: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.textPrimary,
        marginTop: 10
    },
    tag: {
        backgroundColor: colors.surfaceAlt,
        color: colors.textPrimary,
        padding: 5,
        marginVertical: 3,
        borderRadius: 5
    },
    step: {
        marginVertical: 3,
        fontSize: 15,
        lineHeight: 22,
        color: colors.textSecondary,
    },
    stepCard: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 14,
        marginTop: 8,
    },
    stepCounter: {
        fontSize: 13,
        color: '#6b7280',
        marginBottom: 8,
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
        borderColor: '#a7f3d0',
        backgroundColor: '#ecfdf5',
    },
    stepItemCurrent: {
        borderColor: '#93c5fd',
        backgroundColor: '#eff6ff',
    },
    stepIndex: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.textMuted,
        marginBottom: 2,
    },
    primaryButton: {
        backgroundColor: colors.primary,
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    primaryButtonText: {
        color: '#fff',
        fontWeight: '700',
    },
})
