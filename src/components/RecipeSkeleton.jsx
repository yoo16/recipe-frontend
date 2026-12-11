import "../styles/RecipeSkeleton.css";

// 読み込み中のカード。RecipeCard と同じ比率・高さ感でグリッド領域を確保する
export default function RecipeSkeleton({ count = 4 }) {
  return (
    <ul className="recipe-grid" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="skeleton-card">
          <div className="skeleton-card__image" />
          <div className="skeleton-card__body">
            <div className="skeleton-card__line skeleton-card__line--title" />
            <div className="skeleton-card__line skeleton-card__line--short" />
            <div className="skeleton-card__line" />
          </div>
        </li>
      ))}
    </ul>
  );
}
