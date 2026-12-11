import { fetchRecipes } from "../api/recipesApi";
import { useAsync } from "./useAsync";

export const useRecipes = () => useAsync(fetchRecipes, []);
