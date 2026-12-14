import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, Pressable, StatusBar, StyleSheet, Text, TextInput, View } from "react-native";
import { useEcoSensors } from "./src/hooks/useEcoSensors";
import { CATEGORIES, CategorySelector } from "./src/components/CategorySelector";
import { IncidentCard } from "./src/components/IncidentCard";

const keyExtractor = (item) => item.id;

function Button({ label, onPress, disabled, children }) {
  return (
    <Pressable style={styles.button} onPress={onPress} disabled={disabled}>
      {children ?? <Text style={styles.buttonText}>{label}</Text>}
    </Pressable>
  );
}

export default function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [incidents, setIncidents] = useState([]);
  const { imageUri, coords, loadingLocation, takePhoto, pickFromGallery, fetchLocation, resetSensors } =
    useEcoSensors();

  const save = () => {
    const missing = [!title.trim() && "título", !imageUri && "fotografía", !coords && "coordenadas GPS"].filter(Boolean);
    if (missing.length) return Alert.alert("Faltan datos", `Completa: ${missing.join(", ")}.`);
    const incident = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      category,
      imageUri,
      coords,
      createdAt: new Date().toLocaleString("es-CO"),
    };
    setIncidents((prev) => [incident, ...prev]);
    setTitle("");
    setDescription("");
    setCategory(CATEGORIES[0]);
    resetSensors();
  };

  const confirmDelete = useCallback((id) => {
    Alert.alert("Eliminar reporte", "¿Seguro que deseas eliminarlo?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: () => setIncidents((prev) => prev.filter((i) => i.id !== id)) },
    ]);
  }, []);

  const renderItem = useCallback(
    ({ item }) => <IncidentCard item={item} onDelete={confirmDelete} />,
    [confirmDelete]
  );

  const form = (
    <View style={styles.form}>
      <TextInput style={styles.input} placeholder="Título del hallazgo" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Descripción" value={description} onChangeText={setDescription} multiline />
      <CategorySelector value={category} onChange={setCategory} />
      <View style={styles.row}>
        <Button label="Cámara" onPress={takePhoto} />
        <Button label="Galería" onPress={pickFromGallery} />
      </View>
      {imageUri && <Image source={{ uri: imageUri }} style={styles.preview} />}
      <View style={styles.row}>
        <Button label="Capturar Ubicación" onPress={fetchLocation} disabled={loadingLocation}>
          {loadingLocation ? <ActivityIndicator color="#fff" /> : null}
        </Button>
      </View>
      {coords && (
        <Text>Lat: {coords.latitude} | Lon: {coords.longitude} (±{coords.accuracy} m)</Text>
      )}
      <View style={styles.row}>
        <Button label="Guardar reporte" onPress={save} />
      </View>
      <Text style={styles.heading}>Reportes ({incidents.length})</Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.header}>EcoTrack Mobile</Text>
      <FlatList
        data={incidents}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListHeaderComponent={form}
        ListEmptyComponent={<Text>Aún no hay reportes.</Text>}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={5}
        removeClippedSubviews={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f1f5f9" },
  header: { backgroundColor: "#14532d", color: "#fff", fontSize: 20, fontWeight: "bold", padding: 16, paddingTop: (StatusBar.currentHeight ?? 44) + 12 },
  list: { padding: 16, paddingBottom: 64 },
  form: { gap: 10, marginBottom: 12 },
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#94a3b8", borderRadius: 8, padding: 10 },
  row: { flexDirection: "row", gap: 10 },
  button: { flex: 1, backgroundColor: "#166534", borderRadius: 8, padding: 13, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
  preview: { width: "100%", aspectRatio: 4 / 3, borderRadius: 8 },
  heading: { fontSize: 16, fontWeight: "bold", marginTop: 8 },
});
