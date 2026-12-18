"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import LogoSpinner from "@/components/ui/LogoSpinner";

// WebGL scene is client-only (no SSR) and code-split from the initial payload.
const SwarmScene = dynamic(() => import("./SwarmScene"), {
  ssr: false,
  loading: () => <LogoSpinner />,
});

const FRAME = "relative aspect-[4/3] w-full border border-line bg-night sm:aspect-[16/9] lg:aspect-[21/9]";

/** `className` replaces the default frame, for hosts that size the scene themselves. */
export default function SwarmMount({ className = FRAME }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // The formation only flies while it is on screen; scrolling past parks the loop.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "150px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <SwarmScene frameloop={visible ? "always" : "never"} />
    </div>
  );
}
