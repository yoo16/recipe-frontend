import { useEffect, useRef, useState } from "react";

// active が true の間 true。false になっても、開始から最低 minMs は true を保つ(ちらつき防止)
export function useMinDuration(active, minMs = 400) {
  const [holding, setHolding] = useState(active);
  const startedAt = useRef(Date.now());

  useEffect(() => {
    if (active) {
      startedAt.current = Date.now();
      setHolding(true);
      return;
    }
    const rest = minMs - (Date.now() - startedAt.current);
    if (rest <= 0) return setHolding(false);
    const t = setTimeout(() => setHolding(false), rest);
    return () => clearTimeout(t);
  }, [active, minMs]);

  return active || holding;
}
