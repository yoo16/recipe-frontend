import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipes";
import { filterRecipes } from "../lib/filterRecipes";
import RecipeCard from "../components/RecipeCard";
import RecipeFilters from "../components/RecipeFilters";
import StateMessage from "../components/StateMessage";
import RecipeSkeleton from "../components/RecipeSkeleton";

export default function RecipeListPage() {
  const [params, setParams] = useSearchParams();
  const { status, data, retry } = useRecipes();

  const filters = {
    time: params.get("time") ? Number(params.get("time")) : null,
    ing: params.getAll("ing"),
    q: params.get("q") ?? "",
    genre: params.get("genre"),
  };

  const update = (patch) => {
    const next = { ...filters, ...patch };
    const p = new URLSearchParams(params); // mock など他のクエリは保持
    ["time", "ing", "q", "genre"].forEach((k) => p.delete(k));
    if (next.time != null) p.set("time", next.time);
    next.ing.forEach((i) => p.append("ing", i));
    if (next.q) p.set("q", next.q);
    if (next.genre) p.set("genre", next.genre);
    setParams(p, { replace: true });
  };
  const clear = () => update({ time: null, ing: [], genre: null });

  const shown = useMemo(() => (data ? filterRecipes(data, filters) : []), [data, params]); // eslint-disable-line

  let body;
  if (status === "loading") body = (<><StateMessage kind="loading" /><RecipeSkeleton /></>);
  else if (status === "error") body = <StateMessage kind="error" onRetry={retry} />;
  else if (data.length === 0) body = <StateMessage kind="empty" />;
  else if (shown.length === 0) body = <StateMessage kind="noMatch" onClear={clear} />;
  else body = <ul className="recipe-grid">{shown.map((r) => <li key={r.id}><RecipeCard recipe={r} /></li>)}</ul>;

  return (
    <>
      <h1 className="page-title">レシピ一覧</h1>
      <RecipeFilters filters={filters} onChange={update} onClear={clear} count={status === "success" ? shown.length : null} />
      {body}
    </>
  );
}
