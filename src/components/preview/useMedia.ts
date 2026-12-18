"use client";

import { useEffect, useState } from "react";

/** Whether a media query matches: null until mounted, then kept live. */
export function useMedia(query: string): boolean | null {
  const [matches, setMatches] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/** False until mounted and whenever the reader has asked for reduced motion. */
export function useMotion(): boolean {
  return useMedia("(prefers-reduced-motion: reduce)") === false;
}
