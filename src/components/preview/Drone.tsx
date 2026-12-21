/** A quadcopter seen from above, centred on (x, y), for the drawn plates. */
export default function Drone({ x, y, color, size = 14 }: { x: number; y: number; color: string; size?: number }) {
  const r = size * 0.45;
  return (
    <g transform={`translate(${x} ${y})`} stroke={color} strokeWidth="2" fill="none">
      <line x1={-size} y1={-size} x2={size} y2={size} />
      <line x1={-size} y1={size} x2={size} y2={-size} />
      {[-1, 1].flatMap((sx) => [-1, 1].map((sy) => <circle key={`${sx}${sy}`} cx={sx * size} cy={sy * size} r={r} />))}
      <rect x={-r} y={-r} width={r * 2} height={r * 2} fill={color} />
    </g>
  );
}
