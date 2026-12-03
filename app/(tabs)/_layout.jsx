import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const icon = (name) => ({ color, size }) => <Ionicons name={name} size={size} color={color} />;

const TabsLayout = () => (
  <Tabs
    screenOptions={{
      headerStyle: { backgroundColor: "#E4572E" },
      headerTintColor: "#fff",
      headerTitleStyle: { fontFamily: "Poppins-Bold" },
      tabBarActiveTintColor: "#E4572E",
      tabBarLabelStyle: { fontFamily: "Inter-Regular" },
      sceneStyle: { backgroundColor: "#FFF8F0" },
    }}
  >
    <Tabs.Screen name="recetas" options={{ title: "Recetas", tabBarIcon: icon("restaurant-outline") }} />
    <Tabs.Screen name="categorias" options={{ title: "Categorías", tabBarIcon: icon("grid-outline") }} />
    <Tabs.Screen name="favoritos" options={{ title: "Favoritos", tabBarIcon: icon("heart-outline") }} />
    <Tabs.Screen name="nosotros" options={{ title: "Sobre nosotros", tabBarIcon: icon("information-circle-outline") }} />
  </Tabs>
);

export default TabsLayout;
