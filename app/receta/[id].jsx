import React from "react";
import { ScrollView, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useRecipe } from "../../hooks/useRecipes";
import FavoriteButton from "../../components/FavoriteButton";
import Status from "../../components/Status";

/** VISTA 6 - Detalle de una receta (GET /recipes/:id) */
const DetalleReceta = () => {
  const { id } = useLocalSearchParams();
  const { data: recipe, loading, error, reload } = useRecipe(id);

  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <View className="flex-row items-center mb-2">
        <Text className="text-5xl mr-3">{recipe.emoji}</Text>
        <Text className="font-display text-2xl text-dark flex-1">{recipe.name}</Text>
        <FavoriteButton recipeId={recipe.id} size={30} />
      </View>

      <Text className="font-body text-gray-500 mb-1">
        ⏱ {recipe.time} min · Dificultad: {recipe.difficulty}
      </Text>
      <Text className="font-body text-base text-dark mb-5">{recipe.description}</Text>

      <Text className="font-display text-lg text-primary mb-2">Ingredientes</Text>
      {recipe.ingredients.map((ingredient) => (
        <Text key={ingredient} className="font-body text-base text-dark mb-1">
          • {ingredient}
        </Text>
      ))}

      <Text className="font-display text-lg text-primary mt-5 mb-2">Preparación</Text>
      {recipe.steps.map((step, index) => (
        <Text key={step} className="font-body text-base text-dark mb-2">
          {index + 1}. {step}
        </Text>
      ))}
    </ScrollView>
  );
};

export default DetalleReceta;
