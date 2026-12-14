import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Linking } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";

const IMAGE_OPTIONS = { mediaTypes: ["images"], allowsEditing: true, aspect: [4, 3], quality: 0.65 };

function warnPermission(name, canAskAgain) {
  Alert.alert(
    `Permiso de ${name} denegado`,
    canAskAgain
      ? "Puedes volver a intentarlo o habilitarlo en Ajustes."
      : "El permiso está bloqueado. Habilítalo desde Ajustes.",
    [
      { text: "Cancelar", style: "cancel" },
      { text: "Abrir Ajustes", onPress: () => Linking.openSettings() },
    ]
  );
}

export function useEcoSensors() {
  const [imageUri, setImageUri] = useState(null);
  const [coords, setCoords] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const getImage = useCallback(async (requestPermission, launch, name) => {
    try {
      const { granted, canAskAgain } = await requestPermission();
      if (!granted) return warnPermission(name, canAskAgain);
      const result = await launch(IMAGE_OPTIONS);
      if (!result.canceled && isMountedRef.current) setImageUri(result.assets[0].uri);
    } catch {
      Alert.alert("Error", `No fue posible usar ${name.toLowerCase()}.`);
    }
  }, []);

  const takePhoto = useCallback(
    () => getImage(ImagePicker.requestCameraPermissionsAsync, ImagePicker.launchCameraAsync, "Cámara"),
    [getImage]
  );
  const pickFromGallery = useCallback(
    () => getImage(ImagePicker.requestMediaLibraryPermissionsAsync, ImagePicker.launchImageLibraryAsync, "Galería"),
    [getImage]
  );

  const fetchLocation = useCallback(async () => {
    setLoadingLocation(true);
    try {
      const { granted, canAskAgain } = await Location.requestForegroundPermissionsAsync();
      if (!granted) return warnPermission("Ubicación", canAskAgain);
      const { coords: c } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      if (isMountedRef.current) {
        setCoords({
          latitude: c.latitude.toFixed(6),
          longitude: c.longitude.toFixed(6),
          accuracy: Math.round(c.accuracy),
        });
      }
    } catch {
      Alert.alert("Error GPS", "No se obtuvo la ubicación. Verifica que el GPS esté activo.");
    } finally {
      if (isMountedRef.current) setLoadingLocation(false);
    }
  }, []);

  const resetSensors = useCallback(() => {
    setImageUri(null);
    setCoords(null);
  }, []);

  return { imageUri, coords, loadingLocation, takePhoto, pickFromGallery, fetchLocation, resetSensors };
}
