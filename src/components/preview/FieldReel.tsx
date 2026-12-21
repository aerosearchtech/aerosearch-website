import Reveal from "@/components/ui/Reveal";
import { previewField as f } from "@/theme/preview";
import Loop from "./Loop";
import { COLUMN, CONDENSED, GLASS, LABEL } from "./styles";

/** Six loops of our own aircraft. Reduced motion holds each on its first frame. */
export default function FieldReel() {
  return (
    <section id={f.id} className="border-y border-line bg-soil">
      <div className={`${COLUMN} py-24 md:py-32`}>
        <h2 className={`${CONDENSED} mb-14 text-[clamp(48px,6vw,96px)] text-bone`}>{f.title}</h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {f.feeds.map((feed, i) => (
            <Reveal key={feed.num} delay={i * 60}>
              <figure className="relative aspect-[9/16] overflow-hidden border border-line bg-night">
                <Loop clip={feed} alt={feed.alt} />
                <figcaption
                  className={`${LABEL} ${GLASS} absolute inset-x-2 bottom-2 flex justify-between gap-2 px-2.5 py-2 text-[10px] tracking-[0.16em] text-bone-soft`}
                >
                  <span>{feed.num}</span>
                  <span className="text-right">{feed.label}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
