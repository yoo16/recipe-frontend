import { fetchRecipe } from "../api/recipesApi";
import { useAsync } from "./useAsync";

export const useRecipe = (id) => useAsync(() => fetchRecipe(id), [id]);
