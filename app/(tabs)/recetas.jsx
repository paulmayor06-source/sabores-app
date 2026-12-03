import React from "react";
import { FlatList } from "react-native";
import { useRecipes } from "../../hooks/useRecipes";
import RecipeCard from "../../components/RecipeCard";
import Status from "../../components/Status";

/** VISTA 2 - Listado de todas las recetas (GET /recipes) */
const Recetas = () => {
  const { data, loading, error, reload } = useRecipes();

  if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <RecipeCard recipe={item} />}
      contentContainerStyle={{ padding: 16 }}
    />
  );
};

export default Recetas;
