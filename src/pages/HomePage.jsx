import { Link } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipes";
import { GENRES } from "../lib/genres";
import { TIME_LIMITS } from "../lib/times";
import RecipeCard from "../components/RecipeCard";
import RecipeSkeleton from "../components/RecipeSkeleton";
import StateMessage from "../components/StateMessage";
import HeroCarousel from "../components/HeroCarousel";
import "../styles/HomePage.css";

export default function HomePage() {
  const { status, data, retry } = useRecipes();

  let pickup;
  if (status === "loading") pickup = <RecipeSkeleton count={3} />;
  else if (status === "error") pickup = <StateMessage kind="error" onRetry={retry} />;
  else if (data.length === 0) pickup = <StateMessage kind="empty" />;
  else pickup = <ul className="recipe-grid">{data.slice(0, 3).map((r) => <li key={r.id}><RecipeCard recipe={r} /></li>)}</ul>;

  return (
    <div className="home">
      <HeroCarousel recipes={status === "success" ? data.slice(0, 5) : []}>
        <h1 className="home-hero__title">今日のごはん、何にしよう？</h1>
        <p className="home-hero__lead">写真を見ながら、今日作る一品を決めましょう。</p>
      </HeroCarousel>

      <section className="home-section" aria-labelledby="home-find">
        <h2 id="home-find" className="home-section__title">条件から探す</h2>
        <ul className="home-links">
          {TIME_LIMITS.map((t) => (
            <li key={t}><Link className="home-links__item" to={`/recipes?time=${t}`}>{t}分以内</Link></li>
          ))}
          {GENRES.map((g) => (
            <li key={g}><Link className="home-links__item" to={`/recipes?genre=${encodeURIComponent(g)}`}>{g}</Link></li>
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="home-pickup">
        <h2 id="home-pickup" className="home-section__title">ピックアップ</h2>
        {pickup}
        <p className="home-section__more"><Link to="/recipes">すべてのレシピを見る →</Link></p>
      </section>
    </div>
  );
}
