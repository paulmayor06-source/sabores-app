import React from "react";
import { SectionList, Text } from "react-native";
import { useCategories, useRecipes } from "../../hooks/useRecipes";
import RecipeCard from "../../components/RecipeCard";
import Status from "../../components/Status";

/** VISTA 3 - Recetas agrupadas por categoría (GET /categories y GET /recipes) */
const Categorias = () => {
  const categories = useCategories();
  const recipes = useRecipes();

  const loading = categories.loading || recipes.loading;
  const error = categories.error || recipes.error;
  const reload = () => {
    categories.reload();
    recipes.reload();
  };

  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  const sections = categories.data.map((category) => ({
    title: `${category.emoji} ${category.name}`,
    data: recipes.data.filter((recipe) => recipe.categoryId === category.id),
  }));

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <RecipeCard recipe={item} />}
      renderSectionHeader={({ section }) => (
        <Text className="font-display text-xl text-dark bg-cream pt-3 pb-2">{section.title}</Text>
      )}
      contentContainerStyle={{ padding: 16 }}
    />
  );
};

export default Categorias;
