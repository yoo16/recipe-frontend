import { describe, it, expect } from "vitest";
import { filterRecipes } from "./filterRecipes";

const recipes = [
  { id: "1", title: "親子丼", genre: "和食", cookMinutes: 15, ingredients: [{ name: "卵" }] },
  { id: "2", title: "カレー", genre: "洋食", cookMinutes: 40, ingredients: [{ name: "玉ねぎ" }] },
  { id: "3", title: "サラダ", cookMinutes: null, ingredients: [{ name: "溶き卵" }] },
];

describe("filterRecipes", () => {
  it("time: null は含めない", () => {
    expect(filterRecipes(recipes, { time: 20 }).map((r) => r.id)).toEqual(["1"]);
  });
  it("ing: 部分一致", () => {
    expect(filterRecipes(recipes, { ing: ["卵"] }).map((r) => r.id)).toEqual(["1", "3"]);
  });
  it("genre: 一致するもののみ", () => {
    expect(filterRecipes(recipes, { genre: "洋食" }).map((r) => r.id)).toEqual(["2"]);
  });
  it("q: タイトル部分一致", () => {
    expect(filterRecipes(recipes, { q: "カレ" }).map((r) => r.id)).toEqual(["2"]);
  });
  it("q: 材料名にも一致する", () => {
    expect(filterRecipes(recipes, { q: "卵" }).map((r) => r.id)).toEqual(["1", "3"]);
    expect(filterRecipes(recipes, { q: "玉ねぎ" }).map((r) => r.id)).toEqual(["2"]);
  });
  it("q: 空白区切りは AND（全角空白も可）", () => {
    expect(filterRecipes(recipes, { q: "親子丼 卵" }).map((r) => r.id)).toEqual(["1"]);
    expect(filterRecipes(recipes, { q: "カレー　卵" })).toEqual([]);
  });
  it("q: ひらがな・カタカナの違いを無視する", () => {
    expect(filterRecipes(recipes, { q: "かれー" }).map((r) => r.id)).toEqual(["2"]);
    expect(filterRecipes(recipes, { q: "タマネギ" })).toEqual([]); // 漢字・かな混在の別表記は対象外
  });
});
