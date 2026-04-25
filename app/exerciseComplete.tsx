import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../theme/colors'

export default function ExerciseComplete() {
    const [quote, setQuote] = useState('')
    
    useEffect(()=> {
        fetch('https://zenquotes.io/api/random')
            .then(response => response.json())
            .then(data => setQuote(data[0].q))
        .catch(() => setQuote('Consistency beats intensity. Keep showing up.'))
    }, [])

    return (
        <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
            <Text style={styles.title}>Workout Complete</Text>
            <Text style={styles.subtitle}>Great job finishing all instruction steps.</Text>
            <Text style={styles.quote}>{quote}</Text>

            <TouchableOpacity style={styles.button} onPress={() => router.replace('/')}>
            <Text style={styles.buttonText}>Back To Home</Text>
            </TouchableOpacity>
        </View>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  quote: {
    fontSize: 18,
    fontStyle: 'italic',
    color: colors.primaryDark,
    textAlign: 'center',
    marginVertical: 20,
  },
})
