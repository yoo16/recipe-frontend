import { CheckIcon } from "./Icons";
import { GENRES } from "../lib/genres";
import { TIME_LIMITS } from "../lib/times";
import "../styles/RecipeFilters.css";

export default function RecipeFilters({ filters, onChange, onClear, count }) {
  const active = filters.time != null || filters.ing.length > 0 || filters.genre != null;
  return (
    <>
      <div className="recipe-filters">
        {TIME_LIMITS.map((t) => (
          <button key={t} type="button" className="recipe-filters__chip" aria-pressed={filters.time === t}
            onClick={() => onChange({ time: filters.time === t ? null : t })}>
            {filters.time === t && <CheckIcon />}{t}分以内
          </button>
        ))}
        {GENRES.map((g) => (
          <button key={g} type="button" className="recipe-filters__chip" aria-pressed={filters.genre === g}
            onClick={() => onChange({ genre: filters.genre === g ? null : g })}>
            {filters.genre === g && <CheckIcon />}{g}
          </button>
        ))}
        {active && <button type="button" className="recipe-filters__clear" onClick={onClear}>条件をクリア</button>}
      </div>
      {/* 読み込み中・エラー時は count が null。「0件」と誤表示しない */}
      {count != null && <p className="recipe-filters__count" aria-live="polite">{count}件のレシピ</p>}
    </>
  );
}
