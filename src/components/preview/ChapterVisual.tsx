import SwarmMount from "@/components/three/SwarmMount";
import { previewStack } from "@/theme/preview";
import FusionDiagram from "./FusionDiagram";
import { CONDENSED, LABEL } from "./styles";

/**
 * The picture for one capability, by its position in `technology.items`: the
 * live formation, the fusion trace, then two typographic plates.
 */
export default function ChapterVisual({ index }: { index: number }) {
  const { services, sectors } = previewStack;

  if (index === 0) return <SwarmMount className="absolute inset-0" />;
  if (index === 1) return <FusionDiagram />;

  if (index === 2) {
    return (
      <div className="absolute inset-0 grid grid-cols-2 gap-px bg-line">
        {services.map((s) => (
          <div key={s.name} className="flex flex-col justify-end gap-2 bg-night p-6 md:p-8">
            <span className={`${LABEL} text-[11px] text-survey`}>{s.domain}</span>
            <span className={`${CONDENSED} text-3xl font-semibold leading-none text-bone md:text-[40px]`}>{s.name}</span>
          </div>
        ))}
      </div>
    );
  }

  const tones = ["text-bone", "text-bone-muted", "text-stone"];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-5 p-8 md:p-12">
      {sectors.map((name, i) => (
        <span key={name} className={`${CONDENSED} text-4xl font-semibold leading-none md:text-[52px] ${tones[i]}`}>
          {name}
        </span>
      ))}
    </div>
  );
}
