import Reveal from "@/components/ui/Reveal";
import { previewMission as m } from "@/theme/preview";
import { COLUMN, CONDENSED, LABEL } from "./styles";

/** The mission line, closing on its accent. */
export default function Statement() {
  return (
    <section id={m.id} className={`${COLUMN} py-28 md:py-40`}>
      <Reveal>
        <p className={`${LABEL} mb-10 text-bone-muted`}>{m.kicker}</p>
        <p className={`${CONDENSED} max-w-[1180px] text-[clamp(40px,5.2vw,80px)] font-medium leading-[1.02] text-bone`}>
          {m.title} <span className="text-survey">{m.accent}</span>
        </p>
      </Reveal>
    </section>
  );
}
