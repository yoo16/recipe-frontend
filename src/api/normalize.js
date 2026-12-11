// API レスポンス → 画面用データ。API の形が変わったら、ここだけ直す。
// 一覧は ingredient_names（材料名の配列）、詳細は ingredients（[{name, amount}]）が来る。
export function normalizeRecipe(raw) {
  const base = import.meta.env.VITE_API_BASE_URL ?? "";
  const img = raw.image_url ?? null;
  const ingredients = Array.isArray(raw.ingredients)
    ? raw.ingredients
    : (raw.ingredient_names ?? []).map((name) => ({ name, amount: "" }));
  return {
    id: String(raw.id),
    title: raw.title,
    genre: raw.genre ?? null, // 未設定のレシピは null（値は和食・洋食・中華）
    imageUrl: img ? (/^https?:/.test(img) ? img : base + img) : null,
    cookMinutes: raw.cook_minutes ?? null,
    servings: raw.servings ?? null,
    description: raw.description ?? "",
    ingredients,
    steps: raw.steps ?? [],
  };
}
