import Reveal from "@/components/ui/Reveal";
import { previewHorizon as h } from "@/theme/preview";
import { COLUMN, CONDENSED, LABEL } from "./styles";

/** Where the work is headed, in one line. */
export default function Horizon() {
  return (
    <section id={h.id} className={`${COLUMN} py-24 md:py-32`}>
      <Reveal>
        <p className={`${LABEL} mb-10 text-bone-muted`}>{h.kicker}</p>
        <h2 className={`${CONDENSED} text-[clamp(40px,5.2vw,80px)] font-medium text-bone`}>{h.title}</h2>
      </Reveal>
    </section>
  );
}
