import { useEffect, useState } from "react";
import "../styles/HeroCarousel.css";

const INTERVAL_MS = 5000;

// Hero に出す写真(固定)。public/images/recipes/ の写真で、API には依存しない
const SLIDES = [
  "/images/recipes/oyakodon.jpg",
  "/images/recipes/tomato-egg.jpg",
  "/images/recipes/horenso-curry.webp",
  "/images/recipes/ponzu-hiyayakko.jpg",
  "/images/recipes/tuna-pasta.jpg",
];

// 写真を背景にクロスフェードする Hero。children(見出し等)は前面に固定
export default function HeroCarousel({ children }) {
  const slides = SLIDES;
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
        {slides.map((src, i) => (
          <img key={src} className={`hero-carousel__slide${i === index ? " is-active" : ""}`} src={src} alt="" loading={i === 0 ? "eager" : "lazy"} />
        ))}
      </div>
      <div className="hero-carousel__content">{children}</div>

      <div className="hero-carousel__bar">
        <div className="hero-carousel__controls">
          {slides.length > 1 && (
            <>
              <button type="button" className="hero-carousel__pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "自動再生を再開" : "自動再生を一時停止"}>
                {paused ? "▶" : "❚❚"}
              </button>
              {slides.map((src, i) => (
                <button key={src} type="button" className={`hero-carousel__dot${i === index ? " is-active" : ""}`} onClick={() => setIndex(i)} aria-label={`${i + 1}枚目`} aria-current={i === index} />
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
