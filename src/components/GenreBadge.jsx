import "../styles/GenreBadge.css";

export default function GenreBadge({ genre }) {
  if (!genre) return null;
  return <span className="genre-badge">{genre}</span>;
}
