import useApi from "./useApi";

// Hooks específicos que consumen la API simulada
export const useRecipes = () => useApi("/recipes");
export const useRecipe = (id) => useApi(`/recipes/${id}`);
export const useCategories = () => useApi("/categories");
