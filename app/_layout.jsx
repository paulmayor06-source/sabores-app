import "../global.css";
import React, { useEffect } from "react";
import { SplashScreen, Stack } from "expo-router";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { FavoritesProvider } from "../context/FavoritesContext";

SplashScreen.preventAutoHideAsync();

/**
 * Layout raíz = navegación STACK.
 *  - index        -> landing
 *  - (tabs)       -> navegación por TABS (4 vistas)
 *  - receta/[id]  -> detalle de receta (se apila encima de los tabs)
 */
const RootLayout = () => {
  // Las 2 fuentes descargadas (assets/fonts)
  const [fontsLoaded, error] = useFonts({
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "Inter-Regular": require("../assets/fonts/Inter-Regular.ttf"),
  });

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded, error]);

  if (!fontsLoaded && !error) return null;

  return (
    <FavoritesProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#E4572E" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontFamily: "Poppins-Bold" },
          contentStyle: { backgroundColor: "#FFF8F0" },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="receta/[id]" options={{ title: "Receta" }} />
      </Stack>
    </FavoritesProvider>
  );
};

export default RootLayout;
