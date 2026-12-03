import React from "react";
import { ScrollView, Text, View } from "react-native";
import { API_URL } from "../../config/api";

/** VISTA 5 - Sobre nosotros */
const Nosotros = () => (
  <ScrollView contentContainerStyle={{ padding: 24 }}>
    <View className="items-center mb-6">
      <Text className="text-7xl mb-2">👩‍🍳</Text>
      <Text className="font-display text-3xl text-dark">Sabores</Text>
    </View>

    <Text className="font-body text-base text-dark mb-4">
      Sabores es una app móvil multiplataforma (Android e iOS) creada con React Native y Expo.
      Reúne recetas fáciles organizadas por categoría y te permite guardar tus favoritas.
    </Text>

    <Text className="font-display text-lg text-primary mb-1">Tecnologías</Text>
    <Text className="font-body text-base text-dark mb-4">
      React Native · Expo Router (Stack + Tabs) · NativeWind · Expo Haptics · json-server
    </Text>

    <Text className="font-display text-lg text-primary mb-1">API simulada</Text>
    <Text className="font-body text-base text-dark mb-4">{API_URL}</Text>

    <Text className="font-display text-lg text-primary mb-1">Fuentes</Text>
    <Text className="font-body text-base text-dark">Poppins (títulos) e Inter (textos).</Text>
  </ScrollView>
);

export default Nosotros;
