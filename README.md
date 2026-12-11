# 今日のごはん（React フロントエンド）

公開レシピを一覧・絞り込み・詳細表示するサイトです。配布時点でモックデータが入っており、すぐ動かせます。

## 起動・確認

```bash
npm install
npm run dev      # http://localhost:3000/ （モックデータで動作）
npm test         # 絞り込みロジックのテスト
npm run build    # dist/ に本番用ファイルを出力
```

### モックの切り替え（開発時のみ）

URL の末尾に付けると、状態別の表示を確認できます。

| URL | 確認できる状態 |
| --- | --- |
| `/recipes?mock=slow` | 読み込み中（1.5 秒・スケルトンカード） |
| `/recipes?mock=error` | 取得エラー（「再試行」ボタン） |
| `/recipes?mock=empty` | 公開レシピが 0 件 |

## 画面

| パス | 画面 | ファイル |
| --- | --- | --- |
| `/` | トップ | `src/pages/HomePage.jsx` |
| `/recipes` | 一覧（絞り込みは URL のクエリで保持） | `src/pages/RecipeListPage.jsx` |
| `/recipes/:id` | 詳細 | `src/pages/RecipeDetailPage.jsx` |

一覧のクエリ: `time=20`（20分以内）、`ing=卵`、`genre=和食`、`q=キーワード`

## 編集してよい場所

見た目の改善は、次のファイルを編集します。データの取得や画面遷移は、`pages/` と `hooks/` が担当しているので、触らなくても壊れません。

| やりたいこと | 編集するファイル |
| --- | --- |
| 色・余白・角丸・フォント（サイト全体の配色） | `src/styles/tokens.css` |
| ヘッダー・ロゴ・検索欄・スマホの `≡` メニュー | `src/components/SiteHeader.jsx` / `src/styles/SiteHeader.css` |
| トップページのレイアウト | `src/pages/HomePage.jsx` / `src/styles/HomePage.css` |
| レシピカード | `src/components/RecipeCard.jsx` / `src/styles/RecipeCard.css` |
| 絞り込みボタン（チップ） | `src/components/RecipeFilters.jsx` / `src/styles/RecipeFilters.css` |
| 詳細ページ（材料表・手順） | `src/components/RecipeDetail.jsx` / `src/styles/RecipeDetail.css` |
| 読み込み中・0 件・エラー | `src/components/StateMessage.jsx` / `src/styles/StateMessage.css` |
| 読み込み中のスケルトンカード | `src/components/RecipeSkeleton.jsx` / `src/styles/RecipeSkeleton.css` |
| ジャンルのバッジ（カード・詳細で共用） | `src/components/GenreBadge.jsx` / `src/styles/GenreBadge.css` |
| 写真の表示（カード・詳細で共用） | `src/components/RecipeImage.jsx` / `src/styles/RecipeImage.css` |

### CSS を書くときのルール

- 色・余白・角丸は、`tokens.css` の変数（例: `var(--color-accent)`）を使います。値の直書きは避けます。
- 新しい CSS ファイルを作ったら、使うコンポーネントの先頭で `import` してください（`import` されない CSS はビルドに入りません）。
- クラス名は、コンポーネント名を頭に付けます（例: `.recipe-card__title`）。
- `:focus-visible` のスタイルは消さないでください（キーボード操作で現在地が分からなくなります）。
- 文字と背景のコントラスト比は 4.5:1 以上にします。
- アニメーションを付けるときは、`prefers-reduced-motion` で止められるようにします（`base.css` に共通指定があります）。

## 画像

```
public/images/
├─ logo.svg        サイトのロゴ（ヘッダーで使用）
├─ no-image.svg    画像がないレシピの代替画像
└─ recipes/        レシピの写真（モックの imageUrl は /images/recipes/ファイル名）
```

- 写真は横 1200px 程度・500KB 前後に縮小して置いてください（一覧で複数枚読み込むため）。
- ロゴの SVG は色を直接書いています。配色を変えたら、`logo.svg` の色も合わせて直します。

## モックデータ

`src/api/mock/recipes.json` を編集すると、レシピを追加・変更できます。

```json
{ "id": "7", "genre": "和食", "title": "料理名", "imageUrl": "/images/recipes/xxx.jpg",
  "cookMinutes": 15, "servings": 2, "description": "",
  "ingredients": [{ "name": "卵", "amount": "2個" }],
  "steps": ["手順1", "手順2"] }
```

- `genre` は `和食` / `洋食` / `中華`（`src/lib/genres.js`）。
- `imageUrl`・`cookMinutes`・`servings`・`genre` は `null` にできます（画像なし、時間なしなどの確認用）。

## 本番へのデプロイ

1. `.env.production` の `VITE_API_BASE_URL` を確認する（`VITE_USE_MOCK=false`）。
2. `npm run build` を実行し、`dist/` の中身をサーバーに置く。
3. `/recipes/1` などへ直接アクセスしても表示されるよう、Nginx で次の設定を確認する。

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

詳しい仕様は `../docs/frontend-react/recipe-frontend-spec.md` を参照してください。
