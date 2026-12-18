import GlobeMount from "@/components/three/GlobeMount";
import Reveal from "@/components/ui/Reveal";
import { previewClearLandMine as c } from "@/theme/preview";
import { COLUMN, CONDENSED, LABEL } from "./styles";

/** The flagship programme: the scale of the problem, then the three steps that answer it. */
export default function ClearLandMine() {
  const { crisis, approach } = c;
  return (
    <section id={c.id} className={`${COLUMN} py-28 md:py-36`}>
      <Reveal>
        <p className={`${LABEL} mb-8 text-signal`}>■ {crisis.kicker}</p>
        <h2 className={`${CONDENSED} max-w-[1000px] text-[clamp(48px,6vw,96px)] leading-[0.9] text-bone`}>
          {crisis.title}
        </h2>
        <p className="mt-10 max-w-[620px] text-lg leading-relaxed text-bone-muted">{crisis.body}</p>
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
                <dt className={`${CONDENSED} text-[clamp(48px,5vw,80px)] leading-none text-bone`}>{s.value}</dt>
                <dd className="text-[15px] leading-snug text-bone-muted">{s.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
      <p className="mt-4 font-mono text-[11px] text-bone-faint">{crisis.source}</p>

      <Reveal>
        <div className="mt-28 flex flex-wrap items-end justify-between gap-6">
          <h3 className={`${CONDENSED} text-[clamp(40px,4.5vw,72px)] text-bone`}>{approach.title}</h3>
          <p className="max-w-[420px] leading-relaxed text-bone-muted">{approach.body}</p>
        </div>
      </Reveal>
      <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
        {approach.steps.map((s, i) => (
          <Reveal key={s.step} delay={i * 90} className="bg-soil">
            <li className="flex h-full flex-col gap-4 p-8 md:p-10">
              <span className={`${LABEL} text-survey`}>
                0{i + 1} · {s.step}
              </span>
              <span className={`${CONDENSED} text-[32px] font-semibold leading-none text-bone`}>{s.title}</span>
              <span className="text-[15px] text-bone-muted">{s.note}</span>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
