import Reveal from "@/components/ui/Reveal";
import { previewMission as m } from "@/theme/preview";
import { COLUMN, CONDENSED, LABEL } from "./styles";

/** The mission title, split at its comma so the second half can recede. */
export default function Statement() {
  const [lead, rest] = m.title.split(", ");
  return (
    <section id={m.id} className={`${COLUMN} py-28 md:py-40`}>
      <Reveal>
        <p className={`${LABEL} mb-10 text-bone-muted`}>{m.kicker}</p>
        <p className={`${CONDENSED} max-w-[1180px] text-[clamp(40px,5.2vw,80px)] font-medium leading-[1.02] text-bone`}>
          {lead}, <span className="text-stone">{rest}</span>
        </p>
        <p className="mt-12 max-w-[560px] text-lg leading-relaxed text-bone-muted">{m.body}</p>
      </Reveal>
    </section>
  );
}
