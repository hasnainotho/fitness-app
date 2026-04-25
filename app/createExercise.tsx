import { router } from 'expo-router'
import React, { useState } from 'react'
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useExerciseContext } from '../context/exercise-context'
import { colors } from '../theme/colors'

export default function CreateExercise()
{
  const { addExercise } = useExerciseContext()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [bodyParts, setBodyParts] = useState('')
  const [equipments, setEquipments] = useState('')
  const [targetMuscles, setTargetMuscles] = useState('')
  const [secondaryMuscles, setSecondaryMuscles] = useState('')
  const [instructions, setInstructions] = useState('')
  const [gif_url , setGifUrl] = useState('')

  const parseCommaSeparated = (value: string) => {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }

  const onSave = () => {
    if (!name.trim() || !description.trim()) {
      Alert.alert('Validation', 'Please enter exercise name and description.')
      return
    }

    addExercise({
      exerciseId: Date.now().toString(36),
      name: name.trim(),
      description: description.trim(),
      gifUrl: gif_url.trim(),
      bodyParts: parseCommaSeparated(bodyParts),
      equipments: parseCommaSeparated(equipments),
      targetMuscles: parseCommaSeparated(targetMuscles),
      secondaryMuscles: parseCommaSeparated(secondaryMuscles),
      instructions: parseCommaSeparated(instructions),
    })

    router.back()
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior= 'padding'
      keyboardVerticalOffset={85}
    >
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps='handled'
      >
        <View style={styles.field}>
          <Text style={styles.label}>Exercise Name</Text>
          <TextInput value={name} onChangeText={setName} placeholder='Exercise Name' style={styles.input} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Exercise Description</Text>
          <TextInput value={description} onChangeText={setDescription} placeholder='Exercise Description' style={styles.input} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Exercise Body Parts</Text>
          <TextInput value={bodyParts} onChangeText={setBodyParts} placeholder='back, chest' style={styles.input} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Exercise Equipments</Text>
          <TextInput value={equipments} onChangeText={setEquipments} placeholder='barbell, body weight' style={styles.input} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Exercise Target Muscles</Text>
          <TextInput value={targetMuscles} onChangeText={setTargetMuscles} placeholder='delts, triceps' style={styles.input} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Exercise Secondary Muscles</Text>
          <TextInput value={secondaryMuscles} onChangeText={setSecondaryMuscles} placeholder='upper back' style={styles.input} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Exercise Instructions</Text>
          <TextInput value={instructions} onChangeText={setInstructions} placeholder='step1, step2, step3' style={styles.input} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Exercise Gif Url</Text>
          <TextInput value={gif_url} onChangeText={setGifUrl} placeholder='https://example.com/exercise.gif' style={styles.input} />
        </View>
        <TouchableOpacity style={styles.button} onPress={onSave}>
          <Text style={styles.buttonText}>Save Exercise</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: 16,
    flexGrow: 1,
    paddingBottom: 64,
  },
  field: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: colors.textPrimary,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
})

