import { Stack } from "expo-router";
import { ExerciseProvider } from "../context/exercise-context";
import { colors } from "../theme/colors";

export default function RootLayout() {
  return (
    <ExerciseProvider>
      <Stack 
        screenOptions={{
          title: 'Fitness App',
          headerTitleAlign: 'center',
          headerTintColor: '#fff',
          headerStyle: {
            backgroundColor: colors.primary
          },
          contentStyle: {
            backgroundColor: colors.background
          }
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        <Stack.Screen name="createExercise" options={{ title: 'Create Exercise' }} />
        <Stack.Screen name="[exerciseId]" options={{ title: 'Exercise Detail' }} />
        <Stack.Screen name="exerciseSteps" options={{ title: 'Exercise Steps' }} />
        <Stack.Screen name="exerciseComplete" options={{ title: 'Completed' }} />
      </Stack>
    </ExerciseProvider>

  )
}

