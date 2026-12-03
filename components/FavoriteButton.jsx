import React from "react";
import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useFavorites } from "../context/FavoritesContext";

/**
 * Botón de corazón con RETROALIMENTACIÓN HÁPTICA:
 *  - al marcar como favorita: vibración de "éxito"
 *  - al quitarla: un toque ligero
 */
const FavoriteButton = ({ recipeId, size = 26 }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(recipeId);

  const onPress = () => {
    if (active) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    toggleFavorite(recipeId);
  };

  return (
    <Pressable onPress={onPress} hitSlop={10}>
      <Ionicons
        name={active ? "heart" : "heart-outline"}
        size={size}
        color={active ? "#E4572E" : "#2E294E"}
      />
    </Pressable>
  );
};

export default FavoriteButton;
