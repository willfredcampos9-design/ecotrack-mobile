import { Pressable, StyleSheet, Text, View } from "react-native";

export const CATEGORIES = ["Residuos Sólidos", "Vertimiento", "Arbolado", "Ruido"];

export function CategorySelector({ value, onChange }) {
  return (
    <View style={styles.row}>
      {CATEGORIES.map((category) => (
        <Pressable
          key={category}
          onPress={() => onChange(category)}
          style={[styles.chip, value === category && styles.active]}
        >
          <Text style={{ color: value === category ? "#fff" : "#14532d" }}>{category}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderColor: "#166534", borderRadius: 20, paddingVertical: 8, paddingHorizontal: 12 },
  active: { backgroundColor: "#166534" },
});
