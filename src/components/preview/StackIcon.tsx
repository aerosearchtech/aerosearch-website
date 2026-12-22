import type { ReactNode } from "react";
import type { StackIconName } from "@/theme/preview";

/** A quadcopter seen from above: body, four arms, four rotors. */
function Quad({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const a = 5 * s;
  const r = 2.6 * s;
  return (
    <g>
      <path d={`M${x - a} ${y - a}L${x + a} ${y + a}M${x + a} ${y - a}L${x - a} ${y + a}`} />
      <rect x={x - 1.6 * s} y={y - 1.6 * s} width={3.2 * s} height={3.2 * s} fill="currentColor" />
      {[
        [-a, -a],
        [a, -a],
        [-a, a],
        [a, a],
      ].map(([dx, dy]) => (
        <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r={r} />
      ))}
    </g>
  );
}

/** Line glyphs on a 48 grid, drawn in the current text colour. */
const GLYPHS: Record<StackIconName, ReactNode> = {
  // Three aircraft flying as one formation.
  swarm: (
    <>
      <Quad x={24} y={12} />
      <Quad x={11} y={34} />
      <Quad x={37} y={34} />
      <path d="M24 21v4M17 29l3-2M31 29l-3-2" strokeDasharray="1.5 2" />
    </>
  ),
  // Three sensor feeds converging on one fix.
  fusion: (
    <>
      <path d="M4 10c12 0 16 14 26 14M4 24h26M4 38c12 0 16-14 26-14" />
      <circle cx="36" cy="24" r="7" />
      <circle cx="36" cy="24" r="2" fill="currentColor" />
      <path d="M36 13v4M36 31v4M47 24h-4" />
    </>
  ),
  // A satellite, struck out: the fix is held without it.
  gnss: (
    <>
      <g transform="rotate(-45 24 24)">
        <rect x="19" y="19" width="10" height="10" />
        <rect x="5" y="20.5" width="11" height="7" />
        <rect x="32" y="20.5" width="11" height="7" />
        <path d="M16 24h3M29 24h3M24 29v5M20 37c2.5-2 5.5-2 8 0" />
      </g>
      <path d="M8 8l32 32" strokeWidth="2.2" />
    </>
  ),
  // A crewed jet and an unmanned aircraft, linked.
  mumt: (
    <>
      <path d="M13 6l2 9 8 4v3l-8-2-.5 7 3.5 3v2l-5-1-5 1v-2l3.5-3-.5-7-8 2v-3l8-4z" />
      <path d="M19 30c4 4 9 6 13 5" strokeDasharray="1.5 2.5" />
      <Quad x={38} y={36} s={0.9} />
    </>
  ),
};

export default function StackIcon({ name, className }: { name: StackIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      {GLYPHS[name]}
    </svg>
  );
}
