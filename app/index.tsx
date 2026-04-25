import { router } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useExerciseContext } from "../context/exercise-context";
import { colors } from "../theme/colors";

export default function Index() {
  const { exercises } = useExerciseContext();
  return (
    <View style={{ flex: 1, marginBottom: 50 }}>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.exerciseId}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={<Text style={styles.title}>Exercise List</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDescription} numberOfLines={2}>
              {item.description}
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => router.push(`/${item.exerciseId}`)}
            >
              <Text style={styles.buttonText}>See Details</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/createExercise')}
      >
        <Text style={{ color: '#fff', fontSize: 20 }}>+</Text>
      </TouchableOpacity>

    </View>
  );
}


const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: colors.background,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: colors.primary,
    padding: 18,
    borderRadius: 50,
    elevation: 5, // Android shadow
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 16,
    color: colors.textPrimary,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.textPrimary,
    marginBottom: 8,
    textTransform: "capitalize",
  },
  cardDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  button: {
    alignSelf: "flex-start",
    backgroundColor: colors.primaryDark,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
