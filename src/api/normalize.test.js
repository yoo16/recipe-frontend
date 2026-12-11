import { describe, it, expect } from "vitest";
import { normalizeRecipe } from "./normalize";

describe("normalizeRecipe", () => {
  it("一覧: ingredient_names を {name, amount} に変換し、steps は空", () => {
    const r = normalizeRecipe({ id: 1, title: "親子丼", cook_minutes: 15, servings: null, description: null,
      image_url: null, ingredient_names: ["卵", "鶏もも肉"] });
    expect(r).toMatchObject({ id: "1", cookMinutes: 15, servings: null, description: "", imageUrl: null, genre: null, steps: [] });
    expect(r.ingredients).toEqual([{ name: "卵", amount: "" }, { name: "鶏もも肉", amount: "" }]);
  });

  it("詳細: ingredients と steps をそのまま使う", () => {
    const r = normalizeRecipe({ id: 2, title: "x", ingredient_names: ["卵"],
      ingredients: [{ name: "卵", amount: "2個" }], steps: ["切る", "煮る"] });
    expect(r.ingredients).toEqual([{ name: "卵", amount: "2個" }]);
    expect(r.steps).toEqual(["切る", "煮る"]);
  });

  it("image_url: 絶対 URL はそのまま、相対パスは API のベース URL を前置", () => {
    expect(normalizeRecipe({ id: 1, title: "x", image_url: "https://img.example.com/a.jpg" }).imageUrl).toBe("https://img.example.com/a.jpg");
    expect(normalizeRecipe({ id: 1, title: "x", image_url: "/storage/a.jpg" }).imageUrl).toBe("http://localhost:8000/storage/a.jpg");
  });

  it("genre は文字列を保持し、無ければ null", () => {
    expect(normalizeRecipe({ id: 1, title: "x", genre: "和食" }).genre).toBe("和食");
    expect(normalizeRecipe({ id: 1, title: "x" }).genre).toBeNull();
  });
});
