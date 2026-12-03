import React from "react";
import { FlatList, Text, View } from "react-native";
import { useRecipes } from "../../hooks/useRecipes";
import { useFavorites } from "../../context/FavoritesContext";
import RecipeCard from "../../components/RecipeCard";
import Status from "../../components/Status";

/** VISTA 4 - Recetas favoritas (ids guardados en el contexto) */
const Favoritos = () => {
  const { data, loading, error, reload } = useRecipes();
  const { favorites } = useFavorites();

  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  const favoriteRecipes = data.filter((recipe) => favorites.includes(recipe.id));

  if (favoriteRecipes.length === 0) {
    return (
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-6xl mb-4">💔</Text>
        <Text className="font-body text-center text-gray-500">
          Aún no tienes favoritas. Toca el corazón en cualquier receta.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favoriteRecipes}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <RecipeCard recipe={item} />}
      contentContainerStyle={{ padding: 16 }}
    />
  );
};

export default Favoritos;
