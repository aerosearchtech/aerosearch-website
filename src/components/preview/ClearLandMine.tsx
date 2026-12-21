import GlobeMount from "@/components/three/GlobeMount";
import Reveal from "@/components/ui/Reveal";
import { previewClearLandMine as c } from "@/theme/preview";
import { COLUMN, CONDENSED, LABEL } from "./styles";

/** The flagship programme: the scale of the problem, then survey, detect, neutralize. */
export default function ClearLandMine() {
  const { crisis, approach, steps, statTones } = c;
  return (
    <section id={c.id} className={`${COLUMN} scroll-mt-24 pb-28 md:pb-36`}>
      {/* The globe says where; the 2x2 figures beside it say how much. */}
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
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

      <Reveal>
        <h3 id={approach.id} className={`${CONDENSED} mt-28 scroll-mt-24 text-[clamp(40px,4.5vw,72px)] text-bone`}>
          {approach.title}
        </h3>
      </Reveal>
      <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.step} delay={i * 90} className="bg-soil">
            <li className="flex h-full flex-col gap-4 p-8 md:p-10">
              <span className={`${LABEL} text-survey`}>
                0{i + 1} · {s.step}
              </span>
              <span className={`${CONDENSED} text-[32px] font-semibold leading-none text-bone`}>{s.title}</span>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
