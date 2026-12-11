// 仕様書 11 章（配布前チェック）のうち、画面操作で自動確認できる項目
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes";

// jsdom の AbortSignal を Node の Request が受け付けない問題の回避（テスト専用）
const NativeRequest = globalThis.Request;
globalThis.Request = class extends NativeRequest {
  constructor(input, init) {
    if (init && init.signal) { init = { ...init }; delete init.signal; }
    super(input, init);
  }
};

let router;
function open(url) {
  window.history.pushState({}, "", url); // モックの ?mock= は window.location を見る
  router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
}
const count = () => screen.findByText(/^\d+件のレシピ$/);

beforeEach(() => { window.scrollTo = vi.fn(); vi.spyOn(console, "error").mockImplementation(() => {}); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("11章 受け入れ基準", () => {
  it("#1 モックで一覧が表示される", async () => {
    open("/recipes");
    expect((await count()).textContent).toBe("6件のレシピ");
    expect(screen.getByText("ふんわり親子丼")).toBeTruthy();
  });

  it("読み込み中・エラー時に「0件のレシピ」と表示しない", async () => {
    open("/recipes?mock=slow");
    expect(screen.getByText("読み込み中…")).toBeTruthy();
    expect(screen.queryByText(/件のレシピ/)).toBeNull();
    cleanup();
    open("/recipes?mock=error");
    await screen.findByText("レシピを取得できませんでした");
    expect(screen.queryByText(/件のレシピ/)).toBeNull();
  });

  it("#1 詳細が表示される（材料見出しに人数・手順）", async () => {
    open("/recipes/1");
    expect(await screen.findByText("材料（1人分）")).toBeTruthy();
    expect(screen.getByText("溶き卵を回し入れ、半熟になったら火を止める")).toBeTruthy();
  });

  it("#2 「20分以内」＋ ?ing=卵 で2件、URL が ?time=20&ing=卵", async () => {
    open("/recipes?ing=%E5%8D%B5");
    await count();
    fireEvent.click(screen.getByRole("button", { name: "20分以内" }));
    await waitFor(() => expect(screen.getByText("2件のレシピ")).toBeTruthy());
    expect(router.state.location.search).toBe("?time=20&ing=%E5%8D%B5");
    expect(decodeURIComponent(router.state.location.search)).toBe("?time=20&ing=卵");
    expect(screen.getByText("ふんわり親子丼")).toBeTruthy();
    expect(screen.getByText("トマトと卵の炒め物")).toBeTruthy();
    expect(screen.getByRole("button", { name: "20分以内" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("10・20・30分以内の3ボタンで切り替わる（排他・再押下で解除）", async () => {
    open("/recipes");
    await count();
    const btn = (n) => screen.getByRole("button", { name: `${n}分以内` });
    fireEvent.click(btn(10));
    await waitFor(() => expect(screen.getByText("2件のレシピ")).toBeTruthy()); // トマトと卵(10分)・冷やっこ(5分)
    expect(router.state.location.search).toBe("?time=10");
    fireEvent.click(btn(30));
    await waitFor(() => expect(screen.getByText("5件のレシピ")).toBeTruthy()); // 40分のカレー以外
    expect(btn(30).getAttribute("aria-pressed")).toBe("true");
    expect(btn(10).getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(btn(30));
    await waitFor(() => expect(screen.getByText("6件のレシピ")).toBeTruthy());
    expect(router.state.location.search).toBe("");
  });

  it("#2 絞り込みは履歴を積まない（replace）", async () => {
    open("/recipes");
    await count();
    const before = router.state.historyAction;
    fireEvent.click(screen.getByRole("button", { name: "20分以内" }));
    await waitFor(() => expect(router.state.location.search).not.toBe(""));
    expect(router.state.historyAction).toBe("REPLACE");
    expect(before).not.toBe("REPLACE");
  });

  it("検索キーワード「卵」はタイトルだけでなく材料名にも一致する", async () => {
    open("/recipes?q=%E5%8D%B5");
    await waitFor(() => expect(screen.getByText("2件のレシピ")).toBeTruthy());
    expect(screen.getByText("ふんわり親子丼")).toBeTruthy(); // タイトルに「卵」がなくても材料で一致
    expect(screen.getByText("トマトと卵の炒め物")).toBeTruthy();
  });

  it("#3 詳細→「一覧に戻る」で条件が復元される", async () => {
    open("/recipes?time=20&ing=%E5%8D%B5");
    await waitFor(() => expect(screen.getByText("2件のレシピ")).toBeTruthy());
    fireEvent.click(screen.getByText("ふんわり親子丼"));
    const back = await screen.findByText("← 一覧に戻る");
    fireEvent.click(back);
    await waitFor(() => expect(screen.getByText("2件のレシピ")).toBeTruthy());
    expect(decodeURIComponent(router.state.location.search)).toBe("?time=20&ing=卵");
  });

  it("#4 詳細へ直接アクセス→「一覧に戻る」は絞り込みなし", async () => {
    open("/recipes/1");
    const back = await screen.findByText("← 一覧に戻る");
    expect(back.getAttribute("href")).toBe("/recipes");
    fireEvent.click(back);
    expect((await count()).textContent).toBe("6件のレシピ");
  });

  it("#5 条件に合う候補がない→理由と「条件をクリア」", async () => {
    open("/recipes?genre=%E4%B8%AD%E8%8F%AF&time=5");
    expect(await screen.findByText("条件に合うレシピがありません")).toBeTruthy();
    const clear = screen.getAllByRole("button", { name: "条件をクリア" });
    fireEvent.click(clear[clear.length - 1]);
    await waitFor(() => expect(screen.getByText("6件のレシピ")).toBeTruthy());
    expect(router.state.location.search).toBe("");
  });

  it("#6 ?mock=error→エラー案内と「再試行」", async () => {
    open("/recipes?mock=error");
    expect(await screen.findByText("レシピを取得できませんでした")).toBeTruthy();
    expect(screen.getByRole("button", { name: "再試行" })).toBeTruthy();
  });

  it("#6 詳細でもエラー案内と「再試行」", async () => {
    open("/recipes/1?mock=error");
    expect(await screen.findByText("レシピを取得できませんでした")).toBeTruthy();
    expect(screen.getByRole("button", { name: "再試行" })).toBeTruthy();
  });

  it("#7 ?mock=empty→「公開中のレシピはまだありません」", async () => {
    open("/recipes?mock=empty");
    expect(await screen.findByText("公開中のレシピはまだありません")).toBeTruthy();
    expect(screen.queryByText("条件に合うレシピがありません")).toBeNull();
  });

  it("#8 画像なしレシピは代替画像、nullでも表示が崩れない", async () => {
    open("/recipes");
    await count();
    // 画像なし（imageUrl: null）は 6 番。題名に依存せず、詳細リンクから探す
    const card = document.querySelector('a[href="/recipes/6"]');
    const img = within(card).getByRole("img");
    expect(img.getAttribute("src")).toBe("/images/no-image.svg");
    expect(img.getAttribute("alt")).toBe(card.querySelector("h3").textContent);
  });

  it("画像の読み込み失敗でも代替画像に切り替わる", async () => {
    open("/recipes");
    await count();
    const img = within(screen.getByText("ふんわり親子丼").closest("a")).getByRole("img");
    fireEvent.error(img);
    await waitFor(() => expect(img.getAttribute("src")).toBe("/images/no-image.svg"));
  });

  it("時間・人数が null のレシピでも詳細が表示される", async () => {
    const api = await import("./api/recipesApi");
    const base = (await api.fetchRecipe("4"));
    vi.spyOn(api, "fetchRecipe").mockResolvedValue({ ...base, cookMinutes: null, servings: null });
    open("/recipes/4");
    expect(await screen.findByText("材料")).toBeTruthy();
    expect(screen.getByText("時間未設定")).toBeTruthy();
  });

  it("存在しないIDは「レシピが見つかりません」＋一覧へのリンク", async () => {
    open("/recipes/999");
    expect(await screen.findByText("レシピが見つかりません")).toBeTruthy();
    expect(screen.getByRole("link", { name: "一覧へ" }).getAttribute("href")).toBe("/recipes");
  });

  it("未定義のパスは NotFound", async () => {
    open("/nothing-here");
    expect(await screen.findByText("レシピが見つかりません")).toBeTruthy();
  });

  it("トップは / で表示される（リダイレクトしない）", async () => {
    open("/");
    expect(await screen.findByText("今日のごはん、何にしよう？")).toBeTruthy();
    expect(router.state.location.pathname).toBe("/");
  });

  it("#9 スマホ: ≡ メニューが開閉し、aria-expanded が変わる", async () => {
    open("/recipes");
    await count();
    const btn = screen.getByRole("button", { name: "メニューを開く" });
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(btn);
    const closeBtn = screen.getByRole("button", { name: "メニューを閉じる" });
    expect(closeBtn.getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(screen.getByRole("button", { name: "メニューを開く" })).toBeTruthy());
  });

  it("ヘッダーの検索で ?q= が付き、タイトルで絞り込まれる", async () => {
    open("/recipes");
    await count();
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "親子丼" } });
    fireEvent.submit(screen.getByRole("search"));
    await waitFor(() => expect(screen.getByText("1件のレシピ")).toBeTruthy());
    expect(decodeURIComponent(router.state.location.search)).toBe("?q=親子丼");
  });

  it("#9 フィルター・カード・戻るはキーボード操作可能な要素（button / a）", async () => {
    open("/recipes");
    await count();
    expect(screen.getByRole("button", { name: "20分以内" }).tagName).toBe("BUTTON");
    expect(screen.getByText("ふんわり親子丼").closest("a")).toBeTruthy();
  });
});
