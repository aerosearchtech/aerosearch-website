import { previewStack, type PreviewReach } from "@/theme/preview";
import { CONDENSED, LABEL } from "./styles";

/** The typographic plate for a closing card: the three services with their insignia, or the applications. */
export default function ChapterVisual({ chapter }: { chapter: PreviewReach }) {
  const { services, sectors } = previewStack;

  if (chapter.visual === "services") {
    return (
      <div className="absolute inset-0 grid grid-cols-3 gap-px bg-line">
        {services.map((s) => (
          <div key={s.name} className="flex min-w-0 flex-col justify-end gap-2 bg-night p-3 md:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized PNG */}
            <img src={s.logo} alt={s.alt} className="mb-auto h-10 w-auto self-start md:h-24" />
            <span className={`${LABEL} text-[11px] text-survey`}>{s.domain}</span>
            <span className={`${CONDENSED} whitespace-nowrap text-xl font-semibold leading-none text-bone md:text-[40px]`}>{s.name}</span>
          </div>
        ))}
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
