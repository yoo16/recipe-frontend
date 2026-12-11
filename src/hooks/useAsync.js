import { useCallback, useEffect, useState } from "react";
import { NotFoundError } from "../api/recipesApi";

// status: "loading" | "success" | "error" | "notfound"
export function useAsync(fn, deps) {
  const [state, setState] = useState({ status: "loading", data: null });
  const [tick, setTick] = useState(0);
  const retry = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let alive = true;
    setState({ status: "loading", data: null });
    fn().then(
      (data) => alive && setState({ status: "success", data }),
      (err) => {
        if (!alive) return;
        if (err instanceof NotFoundError) return setState({ status: "notfound", data: null });
        console.error(err);
        setState({ status: "error", data: null });
      },
    );
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  return { ...state, retry };
}
