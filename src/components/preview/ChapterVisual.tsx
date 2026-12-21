import SwarmMount from "@/components/three/SwarmMount";
import { previewStack, type PreviewChapter } from "@/theme/preview";
import FusionDiagram from "./FusionDiagram";
import Loop from "./Loop";
import { CONDENSED, LABEL } from "./styles";

/** The picture for one capability: the live formation, the fusion trace, flight footage, or a typographic plate. */
export default function ChapterVisual({ chapter }: { chapter: PreviewChapter }) {
  const { services, sectors } = previewStack;
  const { visual } = chapter;

  if (typeof visual === "object") return <Loop clip={visual} alt={chapter.title} />;
  if (visual === "swarm") return <SwarmMount className="absolute inset-0" />;
  if (visual === "fusion") return <FusionDiagram />;

  if (visual === "services") {
    return (
      <div className="absolute inset-0 grid grid-cols-2 gap-px bg-line">
        {services.map((s) => (
          <div key={s.name} className="flex flex-col justify-end gap-2 bg-night p-6 md:p-8">
            <div className="mb-auto flex gap-3">
              {s.logos.map((logo) => (
                // eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized PNG
                <img key={logo.src} src={logo.src} alt={logo.alt} className="h-10 w-auto md:h-14" />
              ))}
            </div>
            <span className={`${LABEL} text-[11px] text-survey`}>{s.domain}</span>
            <span className={`${CONDENSED} text-3xl font-semibold leading-none text-bone md:text-[40px]`}>{s.name}</span>
          </div>
        ))}
      </div>
    );
  }

  const [lead, ...rest] = sectors;
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-4 p-8 md:p-12">
      <span className={`${CONDENSED} text-4xl font-semibold leading-none text-survey md:text-[56px]`}>{lead}</span>
      {rest.map((name) => (
        <span key={name} className={`${CONDENSED} text-2xl font-semibold leading-none text-bone-muted md:text-[34px]`}>
          {name}
        </span>
      ))}
    </div>
  );
}
