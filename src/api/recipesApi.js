import { normalizeRecipe } from "./normalize";
import mockRecipes from "./mock/recipes.json";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
const BASE = import.meta.env.VITE_API_BASE_URL ?? "";
const TIMEOUT_MS = 10000;

export class NotFoundError extends Error {}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function mockFetch(id) {
  const mode = import.meta.env.DEV ? new URLSearchParams(location.search).get("mock") : null;
  if (mode === "slow") await sleep(1500);
  if (mode === "error") throw new Error("mock error");
  const list = mode === "empty" ? [] : mockRecipes;
  if (id == null) return list;
  const hit = list.find((r) => r.id === id);
  if (!hit) throw new NotFoundError();
  return hit;
}

async function realFetch(path) {
  if (!BASE) {
    console.warn("VITE_API_BASE_URL が未設定です");
    throw new Error("API base URL missing");
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE}${path}`, { signal: ctrl.signal });
    if (res.status === 404) throw new NotFoundError();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// API のレスポンスは { data: ... } で包まれている
function unwrap(body, expectArray) {
  const data = body?.data;
  if (expectArray ? !Array.isArray(data) : data == null || typeof data !== "object") {
    throw new Error("unexpected API response");
  }
  return data;
}

export async function fetchRecipes() {
  if (USE_MOCK) return mockFetch();
  return unwrap(await realFetch("/api/recipes"), true).map(normalizeRecipe);
}

export async function fetchRecipe(id) {
  if (USE_MOCK) return mockFetch(id);
  return normalizeRecipe(unwrap(await realFetch(`/api/recipes/${encodeURIComponent(id)}`), false));
}
