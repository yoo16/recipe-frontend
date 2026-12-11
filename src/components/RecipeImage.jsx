import { useState } from "react";
import "../styles/RecipeImage.css";

const FALLBACK = "/images/no-image.svg";

export default function RecipeImage({ src, alt, ratio }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      className="recipe-image"
      src={!src || failed ? FALLBACK : src}
      alt={alt}
      loading="lazy"
      style={ratio ? { aspectRatio: ratio } : undefined}
      onError={() => setFailed(true)}
    />
  );
}
