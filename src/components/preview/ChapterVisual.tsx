import { previewStack, type PreviewReach } from "@/theme/preview";
import { CONDENSED, LABEL } from "./styles";

/** The plate for a closing card: the three services' insignia, or the applications. */
export default function ChapterVisual({ chapter }: { chapter: PreviewReach }) {
  const { services, sectors } = previewStack;

  if (chapter.visual === "services") {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 p-8 md:gap-12">
        <div className="flex items-center gap-8 md:gap-14">
          {services.logos.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized PNG
            <img key={l.src} src={l.src} alt={l.alt} className="h-16 w-auto md:h-28" />
          ))}
        </div>
        <span className={`${LABEL} text-[11px] text-survey`}>{services.caption}</span>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-5 p-8 md:p-12">
      {sectors.map((name) => (
        <span key={name} className={`${CONDENSED} text-3xl font-semibold leading-none text-bone md:text-[48px]`}>
          {name}
        </span>
      ))}
    </div>
  );
}
