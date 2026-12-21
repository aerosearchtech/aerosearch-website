import GlobeMount from "@/components/three/GlobeMount";
import Reveal from "@/components/ui/Reveal";
import { previewClearLandMine as c } from "@/theme/preview";
import StepPlate from "./StepPlate";
import { COLUMN, CONDENSED, LABEL } from "./styles";

/** The flagship programme: the scale of the problem, then survey, detect, map. */
export default function ClearLandMine() {
  const { crisis, approach, steps, statTones } = c;
  return (
    <section id={c.id} className={`${COLUMN} py-28 md:py-36`}>
      <Reveal>
        <p className={`${LABEL} mb-8 text-signal`}>■ {crisis.kicker}</p>
        <h2 className={`${CONDENSED} max-w-[1000px] text-[clamp(48px,6vw,96px)] leading-[0.9] text-bone`}>
          {crisis.title}
        </h2>
      </Reveal>

      {/* The globe says where; the 2x2 figures beside it say how much. */}
      <div className="mt-20 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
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
            <li className="flex h-full flex-col">
              <div className="relative aspect-[4/3] border-b border-line bg-night">
                <StepPlate index={i} label={s.title} />
              </div>
              <div className="flex flex-col gap-4 p-6 md:p-8">
                <span className={`${LABEL} text-survey`}>
                  0{i + 1} · {s.step}
                </span>
                <span className={`${CONDENSED} text-[28px] font-semibold leading-none text-bone md:text-[32px]`}>{s.title}</span>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
