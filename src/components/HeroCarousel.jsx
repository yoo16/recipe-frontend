import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/HeroCarousel.css";

const INTERVAL_MS = 5000;

// レシピ写真を背景にクロスフェードする Hero。children(見出し等)は前面に固定
export default function HeroCarousel({ recipes, children }) {
  const slides = recipes.filter((r) => r.imageUrl);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false); // 一時停止ボタン
  const [hover, setHover] = useState(false);   // hover / focus 中
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const running = slides.length > 1 && !paused && !hover && !reduced;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [running, slides.length]);

  if (slides.length === 0) return <section className="home-hero">{children}</section>;
  const current = slides[index % slides.length];

  return (
    <section
      className="home-hero home-hero--carousel"
      aria-roledescription="carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="hero-carousel__slides" aria-hidden="true">
        {slides.map((r, i) => (
          <img key={r.id} className={`hero-carousel__slide${i === index ? " is-active" : ""}`} src={r.imageUrl} alt="" loading={i === 0 ? "eager" : "lazy"} />
        ))}
      </div>
      <div className="hero-carousel__content">{children}</div>

      <div className="hero-carousel__bar">
        <Link className="hero-carousel__caption" to={`/recipes/${current.id}`} state={{ from: "" }}>
          {current.title} のレシピを見る →
        </Link>
        <div className="hero-carousel__controls">
          {slides.length > 1 && (
            <>
              <button type="button" className="hero-carousel__pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "自動再生を再開" : "自動再生を一時停止"}>
                {paused ? "▶" : "❚❚"}
              </button>
              {slides.map((r, i) => (
                <button key={r.id} type="button" className={`hero-carousel__dot${i === index ? " is-active" : ""}`} onClick={() => setIndex(i)} aria-label={`${i + 1}枚目: ${r.title}`} aria-current={i === index} />
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
