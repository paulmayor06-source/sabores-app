import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

/** Muestra "cargando" o el error (con botón para reintentar) mientras se consulta la API. */
const Status = ({ loading, error, onRetry }) => (
  <View className="flex-1 items-center justify-center p-6">
    {loading ? (
      <ActivityIndicator size="large" color="#E4572E" />
    ) : (
      <>
        <Text className="font-body text-center text-dark mb-2">
          No se pudo conectar con la API 😕
        </Text>
        <Text className="font-body text-center text-gray-500 mb-4">{error}</Text>
        <Pressable onPress={onRetry} className="bg-primary rounded-full px-6 py-3">
          <Text className="font-display text-white">Reintentar</Text>
        </Pressable>
      </>
    )}
  </View>
);

export default Status;
