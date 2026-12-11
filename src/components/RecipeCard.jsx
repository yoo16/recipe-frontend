import { Link, useLocation } from "react-router-dom";
import RecipeImage from "./RecipeImage";
import GenreBadge from "./GenreBadge";
import { ClockIcon, TagIcon } from "./Icons";
import "../styles/RecipeCard.css";

export default function RecipeCard({ recipe }) {
  const { search } = useLocation();
  const main = recipe.ingredients.slice(0, 3).map((i) => i.name).join("・");
  return (
    <Link className="recipe-card" to={`/recipes/${recipe.id}`} state={{ from: search }}>
      <RecipeImage src={recipe.imageUrl} alt={recipe.title} />
      <div className="recipe-card__body">
        <GenreBadge genre={recipe.genre} />
        <h3 className="recipe-card__title">{recipe.title}</h3>
        <p className="recipe-card__meta"><ClockIcon /> {recipe.cookMinutes != null ? `${recipe.cookMinutes}分` : "時間未設定"}</p>
        {main && <p className="recipe-card__meta"><TagIcon /> {main}</p>}
      </div>
    </Link>
  );
}
