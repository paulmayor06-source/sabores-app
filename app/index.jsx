import React from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

/** VISTA 1 - Landing */
const Landing = () => {
  const onStart = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.replace("/recetas");
  };

  return (
    <SafeAreaView className="flex-1 bg-primary">
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-8xl mb-6">🍲</Text>
        <Text className="font-display text-5xl text-white mb-3">Sabores</Text>
        <Text className="font-body text-lg text-white text-center mb-10">
          Recetas fáciles y deliciosas para cocinar todos los días.
        </Text>
        <Pressable onPress={onStart} className="bg-white rounded-full px-10 py-4 active:opacity-80">
          <Text className="font-display text-primary text-lg">Ver recetas</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Landing;
