import Constants from "expo-constants";
import { Platform } from "react-native";

const PORT = 3000;

// Detecta la IP del PC que ejecuta "expo start" (sirve para celular físico).
// Si no la encuentra: 10.0.2.2 es el "localhost" del PC visto desde el emulador de Android.
const getHost = () => {
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) return hostUri.split(":")[0];
  return Platform.OS === "android" ? "10.0.2.2" : "localhost";
};

export const API_URL = `http://${getHost()}:${PORT}`;
