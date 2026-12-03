import React from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import FavoriteButton from "./FavoriteButton";

const RecipeCard = ({ recipe }) => (
  <Pressable
    onPress={() => router.push(`/receta/${recipe.id}`)}
    className="flex-row items-center bg-white rounded-2xl p-4 mb-3 active:opacity-70"
  >
    <Text className="text-4xl mr-4">{recipe.emoji}</Text>
    <View className="flex-1">
      <Text className="font-display text-base text-dark">{recipe.name}</Text>
      <Text className="font-body text-sm text-gray-500">
        {recipe.time} min · {recipe.difficulty}
      </Text>
    </View>
    <FavoriteButton recipeId={recipe.id} />
  </Pressable>
);

export default RecipeCard;
