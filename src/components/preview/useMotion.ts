"use client";

import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** False until mounted and whenever the reader has asked for reduced motion. */
export function useMotion(): boolean {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setAllowed(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return allowed;
}
