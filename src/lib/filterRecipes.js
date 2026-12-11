// 全角・半角、大文字小文字、ひらがな・カタカナの違いを無視して比較する
const norm = (s) =>
  String(s ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

const hasIngredient = (r, word) => r.ingredients.some((i) => norm(i.name).includes(norm(word)));

export function filterRecipes(recipes, { time, ing = [], q = "", genre = null } = {}) {
  // q は空白区切りの複数語（AND）。各語はタイトルか材料名のどちらかに一致すればよい
  const words = norm(q).split(/\s+/).filter(Boolean);
  return recipes.filter((r) => {
    if (time != null && !(r.cookMinutes != null && r.cookMinutes <= time)) return false;
    if (!ing.every((word) => hasIngredient(r, word))) return false; // URL の ?ing= 用（互換）
    if (genre && r.genre !== genre) return false;
    if (!words.every((w) => norm(r.title).includes(w) || hasIngredient(r, w))) return false;
    return true;
  });
}
