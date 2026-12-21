import { previewHero } from "@/theme/preview";
import HeroVideo from "./HeroVideo";
import RiseText from "./RiseText";
import { COLUMN, CONDENSED, GLASS, LABEL } from "./styles";

/**
 * Footage first, words over it. On a laptop the copy sits bottom-left with the
 * aircraft to its right; on a phone the headline takes the sky, the rest takes
 * the ground, and the aircraft holds the band between them.
 */
export default function Hero() {
  const h = previewHero;
  return (
    <section id="top" className="overflow-hidden border-b border-line bg-night">
      <div className="relative">
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/55 to-night/10 max-md:bg-gradient-to-b max-md:from-night/90 max-md:via-night/10 max-md:to-night/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-transparent to-transparent max-md:hidden" />

        <div
          className={`${LABEL} ${GLASS} absolute right-6 top-6 flex gap-6 px-4 py-2.5 text-[11px] text-bone-soft md:right-10`}
        >
          <span>{h.feed.num}</span>
          <span>
            <span className="animate-pulse-soft text-signal motion-reduce:animate-none">
              ●
            </span>{" "}
            {h.feed.status}
          </span>
        </div>

        <div
          className={`${COLUMN} relative flex min-h-[min(880px,calc(100svh-72px))] items-end max-md:min-h-[177.78vw] max-md:items-stretch`}
        >
          <div className="max-w-[820px] pb-14 pt-24 max-md:flex max-md:flex-col max-md:pb-10 max-md:pt-[72px]">
            <p className={`${LABEL} mb-8 text-survey`}>■ {h.kicker}</p>
            {/* Headline kept smaller than the footage, so the aircraft carries the screen. */}
            <h1
              aria-label={h.lines.join(" ")}
              className={`${CONDENSED} text-[clamp(52px,6.8vw,112px)] tracking-[-0.01em] text-bone`}
            >
              <RiseText lines={h.lines} accent={h.lines.length - 1} />
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
