import { Outlet, ScrollRestoration } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main className="site-main"><Outlet /></main>
      <ScrollRestoration />
    </>
  );
}
