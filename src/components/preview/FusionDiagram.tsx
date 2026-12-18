import { colors, feeds } from "@/theme/colors";
import { previewStack } from "@/theme/preview";

/** Each channel's trace: a little noise, and one shared bump where the contact is. */
const TRACES = [
  "180,100 220,92 260,108 300,95 340,112 380,60 420,104 460,96 500,110 540,94 580,106 620,98 660,104 740,100",
  "180,200 220,210 260,196 300,206 340,190 380,168 420,198 460,212 500,194 540,206 580,198 620,208 660,196 740,202",
  "180,300 220,306 260,294 300,310 340,296 380,262 420,300 460,292 500,308 540,296 580,304 620,294 660,306 740,300",
];
const FUSED = "180,430 340,430 360,428 380,360 400,428 420,430 740,430";
const LABEL_Y = [110, 210, 310, 440];

/** Illustrative: three noisy channels agree on one contact, and only it survives the merge. */
export default function FusionDiagram() {
  const { fusionChannels, fusionLabel } = previewStack;
  return (
    <svg viewBox="0 0 800 520" className="absolute inset-0 h-full w-full" role="img" aria-label={fusionLabel}>
      <g className="font-mono" fontSize="12" fill={colors.boneMuted}>
        {fusionChannels.map((name, i) => (
          <text key={name} x="60" y={LABEL_Y[i]}>
            {name.toUpperCase()}
          </text>
        ))}
      </g>
      {TRACES.map((points, i) => (
        <polyline key={points} points={points} fill="none" stroke={feeds[i]} strokeWidth="2" />
      ))}
      <polyline points={FUSED} fill="none" stroke={colors.bone} strokeWidth="3" />
      <circle cx="380" cy="360" r="14" fill="none" stroke={colors.signal} strokeWidth="2" />
    </svg>
  );
}
