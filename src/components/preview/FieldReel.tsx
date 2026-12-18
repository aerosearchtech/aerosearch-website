"use client";

import Reveal from "@/components/ui/Reveal";
import { previewField as f } from "@/theme/preview";
import { COLUMN, CONDENSED, LABEL } from "./styles";
import { useMotion } from "./useMotion";

const FILL = "absolute inset-0 h-full w-full object-cover saturate-[.8]";

/** Six loops of our own aircraft. Reduced motion holds each on its first frame. */
export default function FieldReel() {
  const motion = useMotion();
  return (
    <section id={f.id} className="border-y border-line bg-soil">
      <div className={`${COLUMN} py-24 md:py-32`}>
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${CONDENSED} text-[clamp(48px,6vw,96px)] text-bone`}>{f.title}</h2>
          <p className="max-w-[420px] leading-relaxed text-bone-muted">{f.body}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {f.feeds.map((feed, i) => (
            <Reveal key={feed.num} delay={i * 60}>
              <figure className="relative aspect-[9/16] overflow-hidden border border-line bg-night">
                {motion ? (
                  <video src={feed.src} poster={feed.poster} autoPlay muted loop playsInline aria-label={feed.alt} className={FILL} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element -- static export, pre-graded still
                  <img src={feed.poster} alt={feed.alt} className={FILL} />
                )}
                <figcaption
                  className={`${LABEL} absolute inset-x-0 bottom-0 flex justify-between gap-2 bg-gradient-to-t from-night/90 to-transparent px-3 pb-3 pt-10 text-[10px] tracking-[0.16em] text-bone-soft`}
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
