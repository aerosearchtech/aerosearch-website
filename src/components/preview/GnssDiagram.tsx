import { colors } from "@/theme/colors";
import { previewStack } from "@/theme/preview";
import Drone from "./Drone";

const PLANNED = "120,170 680,170 680,260 120,260 120,350 680,350 680,440 120,440";
const BEFORE = "120,170 680,170 680,260 400,260";
const AFTER = "400,260 120,263 120,348 680,353 680,438 200,442";

/** Illustrative: satellite positioning drops mid-survey and the aircraft holds its planned track on board. */
export default function GnssDiagram() {
  const g = previewStack.gnss;
  return (
    <svg viewBox="0 0 800 520" className="absolute inset-0 h-full w-full" role="img" aria-label={g.label}>
      <polyline points={PLANNED} fill="none" stroke={colors.boneFaint} strokeWidth="2" strokeDasharray="2 8" />
      <polyline points={BEFORE} fill="none" stroke={colors.survey} strokeWidth="3" />
      <polyline points={AFTER} fill="none" stroke={colors.survey} strokeWidth="3" strokeDasharray="12 8" />
      <circle cx="400" cy="260" r="12" fill="none" stroke={colors.signal} strokeWidth="2" />
      <Drone x={200} y={442} color={colors.bone} />

      {/* Satellite, struck through. */}
      <g transform="translate(640 80)" stroke={colors.boneMuted} strokeWidth="2" fill="none">
        <rect x="-10" y="-10" width="20" height="20" />
        <rect x="-44" y="-6" width="28" height="12" />
        <rect x="16" y="-6" width="28" height="12" />
        <line x1="-52" y1="-30" x2="52" y2="30" stroke={colors.signal} />
      </g>
      <g className="font-mono" fontSize="13" letterSpacing="2">
        <text x="400" y="232" textAnchor="middle" fill={colors.signal}>
          {g.lost.toUpperCase()}
        </text>
        {/* Key, top-left: the plate's caption chip sits bottom-left. */}
        <line x1="60" y1="60" x2="90" y2="60" stroke={colors.boneFaint} strokeWidth="2" strokeDasharray="2 6" />
        <text x="102" y="64" fill={colors.boneMuted}>
          {g.planned.toUpperCase()}
        </text>
        <line x1="60" y1="96" x2="90" y2="96" stroke={colors.survey} strokeWidth="3" strokeDasharray="10 6" />
        <text x="102" y="100" fill={colors.boneMuted}>
          {g.held.toUpperCase()}
        </text>
      </g>
    </svg>
  );
}
