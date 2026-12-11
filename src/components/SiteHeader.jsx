import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { MenuIcon, CloseIcon, SearchIcon } from "./Icons";
import "../styles/SiteHeader.css";

export default function SiteHeader() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const onSearch = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q").trim();
    setMenuOpen(false);
    navigate(q ? `/recipes?q=${encodeURIComponent(q)}` : "/recipes");
  };

  return (
    <header className={`site-header${menuOpen ? " site-header--open" : ""}`}>
      <div className="site-header__inner">
        <Link className="site-header__title" to="/" onClick={() => setMenuOpen(false)}>
          <img className="site-header__logo" src="/images/logo.svg" alt="" width="40" height="40" />
          今日のごはん
        </Link>
        <button type="button" className="menu-button" aria-expanded={menuOpen} aria-controls="site-menu"
          aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"} onClick={() => setMenuOpen((o) => !o)}>
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
        <div id="site-menu" className="site-menu">
        <nav className="site-nav" aria-label="メインメニュー">
          <NavLink className="site-nav__link" to="/" end onClick={() => setMenuOpen(false)}>ホーム</NavLink>
          <NavLink className="site-nav__link" to="/recipes" end onClick={() => setMenuOpen(false)}>レシピ一覧</NavLink>
        </nav>
        <form className="site-search" role="search" onSubmit={onSearch}>
          <span className="site-search__icon"><SearchIcon /></span>
          <input className="site-search__input" name="q" type="search" placeholder="レシピを検索"
            aria-label="レシピを検索" defaultValue={params.get("q") ?? ""} />
          <button className="site-search__button" type="submit">検索</button>
        </form>
        </div>
      </div>
    </header>
  );
}
