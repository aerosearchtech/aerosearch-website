import { colors } from "@/theme/colors";
import Drone from "./Drone";

/** The same patch of ground in every panel, so the three read as one sequence. */
const GROUND = { x: 40, y: 30, w: 320, h: 240 };
const SWEEP = "60,60 340,60 340,120 60,120 60,180 340,180 340,240 120,240";
/** Fixed scatter, so the build is deterministic: ground clutter, three of which are real. */
const CLUTTER: readonly (readonly [number, number])[] = [
  [78, 52], [130, 88], [176, 64], [222, 110], [268, 70], [318, 96], [94, 150], [150, 196],
  [204, 160], [252, 214], [300, 170], [336, 236], [70, 236], [118, 120], [286, 128], [190, 246],
];
const HITS = [2, 8, 13];
const CELL = 40;

/** One illustrative panel of the survey, detect, map sequence. */
export default function StepPlate({ index, label }: { index: number; label: string }) {
  const hit = HITS.map((i) => CLUTTER[i]);
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" role="img" aria-label={label}>
      <rect x={GROUND.x} y={GROUND.y} width={GROUND.w} height={GROUND.h} fill={colors.ridge} stroke={colors.line} />

      {index === 0 && (
        <>
          <polyline points={SWEEP} fill="none" stroke={colors.survey} strokeWidth="2" strokeDasharray="8 6" />
          <Drone x={120} y={240} color={colors.bone} size={11} />
        </>
      )}

      {index === 1 &&
        CLUTTER.map(([x, y], i) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="3.5" fill={colors.boneFaint} />
            {HITS.includes(i) && <circle cx={x} cy={y} r="13" fill="none" stroke={colors.signal} strokeWidth="2" />}
          </g>
        ))}

      {index === 2 && (
        <>
          {Array.from({ length: GROUND.w / CELL - 1 }, (_, i) => GROUND.x + (i + 1) * CELL).map((x) => (
            <line key={`v${x}`} x1={x} y1={GROUND.y} x2={x} y2={GROUND.y + GROUND.h} stroke={colors.line} />
          ))}
          {Array.from({ length: GROUND.h / CELL - 1 }, (_, i) => GROUND.y + (i + 1) * CELL).map((y) => (
            <line key={`h${y}`} x1={GROUND.x} y1={y} x2={GROUND.x + GROUND.w} y2={y} stroke={colors.line} />
          ))}
          {hit.map(([x, y]) => {
            const cx = GROUND.x + Math.floor((x - GROUND.x) / CELL) * CELL;
            const cy = GROUND.y + Math.floor((y - GROUND.y) / CELL) * CELL;
            return (
              <g key={`${x}-${y}`}>
                <rect x={cx} y={cy} width={CELL} height={CELL} fill={colors.signalDim} />
                <path d={`M${x} ${y} l-7 -16 h14 Z`} fill={colors.signal} />
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
}
