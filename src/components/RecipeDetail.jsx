import RecipeImage from "./RecipeImage";
import GenreBadge from "./GenreBadge";
import { ClockIcon } from "./Icons";
import "../styles/RecipeDetail.css";

export default function RecipeDetail({ recipe }) {
  return (
    <article className="recipe-detail">
      <RecipeImage src={recipe.imageUrl} alt={recipe.title} />
      <GenreBadge genre={recipe.genre} />
      <h1 className="recipe-detail__title">{recipe.title}</h1>
      <p className="recipe-detail__meta"><ClockIcon /> {recipe.cookMinutes != null ? `${recipe.cookMinutes}分` : "時間未設定"}</p>
      {recipe.description && <p>{recipe.description}</p>}
      <h2 className="recipe-detail__heading">{recipe.servings != null ? `材料（${recipe.servings}人分）` : "材料"}</h2>
      <table className="recipe-detail__ingredients">
        <tbody>
          {recipe.ingredients.map((i, idx) => (
            <tr key={idx}><th scope="row">{i.name}</th><td>{i.amount}</td></tr>
          ))}
        </tbody>
      </table>
      <h2 className="recipe-detail__heading">作り方</h2>
      <ol className="recipe-detail__steps">
        {recipe.steps.map((s, idx) => <li key={idx} className="recipe-detail__step">{s}</li>)}
      </ol>
    </article>
  );
}
