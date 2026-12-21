import { colors, feeds } from "@/theme/colors";
import { previewStack } from "@/theme/preview";
import Drone from "./Drone";

const CREWED = { x: 210, y: 250 };
const TEAM = { x: 470, y: 430 };
const AIRCRAFT = [
  { x: 590, y: 110 },
  { x: 650, y: 250 },
  { x: 590, y: 390 },
];

/** Illustrative: a crewed platform tasks three aircraft, which report to a team on the ground. */
export default function MumtDiagram() {
  const m = previewStack.mumt;
  return (
    <svg viewBox="0 0 800 520" className="absolute inset-0 h-full w-full" role="img" aria-label={m.label}>
      {AIRCRAFT.map((a, i) => (
        <g key={`${a.x}-${a.y}`}>
          <line x1={CREWED.x} y1={CREWED.y} x2={a.x} y2={a.y} stroke={feeds[i]} strokeWidth="2" strokeDasharray="10 7" />
          <line x1={a.x} y1={a.y} x2={TEAM.x} y2={TEAM.y} stroke={colors.boneFaint} strokeWidth="1.5" />
          <Drone x={a.x} y={a.y} color={feeds[i]} size={16} />
        </g>
      ))}

      {/* Crewed platform: a larger airframe in plan view. */}
      <path
        d={`M${CREWED.x + 46} ${CREWED.y} L${CREWED.x - 34} ${CREWED.y - 40} L${CREWED.x - 18} ${CREWED.y} L${CREWED.x - 34} ${CREWED.y + 40} Z`}
        fill={colors.bone}
      />
      {[-16, 0, 16].map((dx) => (
        <circle key={dx} cx={TEAM.x + dx} cy={TEAM.y} r="6" fill={colors.survey} />
      ))}

      <g className="font-mono" fontSize="13" letterSpacing="2" fill={colors.boneMuted}>
        <text x={CREWED.x - 34} y={CREWED.y + 76}>
          {m.crewed.toUpperCase()}
        </text>
        <text x={TEAM.x} y={TEAM.y + 36} textAnchor="middle">
          {m.team.toUpperCase()}
        </text>
      </g>
    </svg>
  );
}
