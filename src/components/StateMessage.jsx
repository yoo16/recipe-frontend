import { Link } from "react-router-dom";
import "../styles/StateMessage.css";

const TEXT = {
  loading: "読み込み中…",
  empty: "公開中のレシピはまだありません",
  noMatch: "条件に合うレシピがありません",
  error: "レシピを取得できませんでした",
  notFound: "レシピが見つかりません",
};

export default function StateMessage({ kind, onRetry, onClear }) {
  return (
    <div className={`state-message${kind === "loading" ? " state-message--loading" : ""}`} role={kind === "error" ? "alert" : undefined} aria-live="polite">
      <p className="state-message__title">{TEXT[kind]}</p>
      {kind === "error" && onRetry && <button type="button" className="state-message__action" onClick={onRetry}>再試行</button>}
      {kind === "noMatch" && onClear && <button type="button" className="state-message__action" onClick={onClear}>条件をクリア</button>}
      {kind === "notFound" && <Link className="state-message__action" to="/recipes">一覧へ</Link>}
    </div>
  );
}
