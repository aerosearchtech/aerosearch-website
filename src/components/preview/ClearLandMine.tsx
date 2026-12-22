import GlobeMount from "@/components/three/GlobeMount";
import Reveal from "@/components/ui/Reveal";
import { previewClearLandMine as c } from "@/theme/preview";
import Loop from "./Loop";
import { COLUMN, CONDENSED, GLASS, LABEL } from "./styles";

/** The flagship programme: the scale of the problem, then survey, detect, neutralize. */
export default function ClearLandMine() {
  const { crisis, approach, steps, statTones } = c;
  return (
    <section id={c.id} className="scroll-mt-24">
      {/* The globe says where; the 2x2 figures beside it say how much. */}
      <div className={`${COLUMN} grid gap-10 pb-28 lg:grid-cols-2 lg:items-center lg:gap-16`}>
        <Reveal className="mx-auto w-full max-w-md lg:max-w-none">
          <GlobeMount />
        </Reveal>
        <dl className="grid grid-cols-2 gap-px border border-line bg-line">
          {crisis.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-night">
              <div className="flex h-full flex-col gap-4 p-6 md:p-8">
                <span className={`h-1 w-10 ${statTones[i].bar}`} aria-hidden />
                <dt className={`${CONDENSED} whitespace-nowrap text-[clamp(36px,5vw,80px)] leading-none ${statTones[i].text}`}>{s.value}</dt>
                <dd className="text-[15px] leading-snug text-bone-muted">{s.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>

      {/* How it works, over footage, full-bleed as in the hero. */}
      <div id={approach.id} className="relative scroll-mt-24 overflow-hidden border-y border-line">
        {/* On a phone the clip keeps its own 9:16 frame at the top, so the aircraft clears the cards. */}
        <div className="absolute inset-x-0 top-0 h-[177.78vw] md:inset-0 md:h-auto">
          <Loop clip={c.clip} alt={c.clipAlt} />
          <div className="absolute inset-0 bg-gradient-to-b from-night/80 via-night/30 to-night md:to-night/85" />
        </div>
        <div className={`${COLUMN} relative py-28 md:py-36`}>
          <Reveal>
            <h3 className={`${CONDENSED} text-[clamp(40px,4.5vw,72px)] text-bone`}>{approach.title}</h3>
          </Reveal>
          <ol className="mt-80 grid gap-4 md:mt-64 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={i * 90}>
                <li className={`${GLASS} flex h-full flex-col gap-4 p-8 md:p-10`}>
                  <span className={`${LABEL} text-survey`}>
                    0{i + 1} · {s.step}
                  </span>
                  <span className={`${CONDENSED} text-[32px] font-semibold leading-none text-bone`}>{s.title}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
