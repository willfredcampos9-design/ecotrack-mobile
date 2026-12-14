import { memo } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

function IncidentCardBase({ item, onDelete }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUri }} style={styles.thumb} resizeMode="cover" resizeMethod="resize" />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.category}>{item.category}</Text>
        {!!item.description && <Text>{item.description}</Text>}
        <Text style={styles.meta}>
          {item.coords.latitude}, {item.coords.longitude} (±{item.coords.accuracy} m)
        </Text>
        <Text style={styles.meta}>{item.createdAt}</Text>
        <Pressable onPress={() => onDelete(item.id)} hitSlop={8}>
          <Text style={styles.delete}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  );
}

export const IncidentCard = memo(IncidentCardBase);

const styles = StyleSheet.create({
  card: { flexDirection: "row", gap: 12, backgroundColor: "#fff", borderRadius: 10, padding: 10, marginBottom: 12 },
  thumb: { width: 90, height: 68, borderRadius: 8, backgroundColor: "#e2e8f0" },
  info: { flex: 1, gap: 2 },
  title: { fontWeight: "bold", fontSize: 15 },
  category: { color: "#166534", fontWeight: "600" },
  meta: { color: "#64748b", fontSize: 12 },
  delete: { color: "#b91c1c", fontWeight: "bold", marginTop: 6 },
});
