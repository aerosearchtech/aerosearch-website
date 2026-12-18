import { previewHero } from "@/theme/preview";
import HeroVideo from "./HeroVideo";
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
        <div className="absolute inset-0 bg-gradient-to-r from-night/70 via-night/30 to-transparent max-md:bg-gradient-to-b max-md:from-night/90 max-md:via-night/10 max-md:to-night/90" />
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
          className={`${COLUMN} relative flex min-h-[min(880px,calc(100svh-72px))] items-end max-md:min-h-[980px] max-md:items-stretch`}
        >
          <div className="max-w-[820px] pb-14 pt-24 max-md:flex max-md:flex-col max-md:pb-10 max-md:pt-[72px]">
            <p className={`${LABEL} mb-8 text-survey`}>■ {h.kicker}</p>
            <h1
              className={`${CONDENSED} text-[clamp(72px,10.5vw,168px)] tracking-[-0.01em] text-bone`}
            >
              {h.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block text-survey">{h.accent}</span>
            </h1>
            <div
              className={`${GLASS} mt-8 max-w-[600px] p-6 max-md:mt-auto md:p-7`}
            >
              <p className="text-lg leading-relaxed text-bone-soft max-md:text-base md:text-[19px]">
                {h.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={h.primary.href}
                  className="bg-bone px-7 py-[18px] text-[15px] font-semibold text-night transition-colors hover:bg-survey"
                >
                  {h.primary.label}
                </a>
                <a
                  href={h.secondary.href}
                  className="border border-bone/40 bg-bone/5 px-7 py-[18px] text-[15px] text-bone transition-colors hover:border-bone"
                >
                  {h.secondary.label} →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <ul
          className={`${COLUMN} ${LABEL} flex flex-wrap gap-x-12 gap-y-4 py-[22px] text-bone-muted`}
        >
          {h.proof.map((item, i) => (
            <li key={item}>
              {i === 0 && <span className="text-survey">★ </span>}
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
