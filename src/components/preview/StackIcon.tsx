import type { ReactNode } from "react";
import type { StackIconName } from "@/theme/preview";

/** Line glyphs on a 24 grid, drawn in the current text colour. */
const PATHS: Record<StackIconName, ReactNode> = {
  // Five aircraft in a V.
  swarm: (
    <>
      <circle cx="12" cy="6" r="1.8" />
      <circle cx="7.5" cy="11" r="1.8" />
      <circle cx="16.5" cy="11" r="1.8" />
      <circle cx="3.5" cy="16" r="1.8" />
      <circle cx="20.5" cy="16" r="1.8" />
    </>
  ),
  // Two feeds overlapping into one reading.
  fusion: (
    <>
      <circle cx="9" cy="12" r="6" />
      <circle cx="15" cy="12" r="6" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </>
  ),
  // A position fix held with the satellite struck out.
  gnss: (
    <>
      <circle cx="12" cy="12" r="7" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      <path d="M8 8l8 8" />
    </>
  ),
  // A crewed platform and an unmanned one, linked.
  mumt: (
    <>
      <rect x="2.5" y="9" width="6" height="6" />
      <circle cx="18.5" cy="12" r="3" />
      <path d="M8.5 12h7" strokeDasharray="2 2" />
    </>
  ),
};

export default function StackIcon({ name, className }: { name: StackIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden className={className}>
      {PATHS[name]}
    </svg>
  );
}
