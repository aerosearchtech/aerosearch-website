import Reveal from "@/components/ui/Reveal";
import { previewStack as s } from "@/theme/preview";
import { COLUMN, CONDENSED } from "./styles";

const pad = (n: number): string => String(n).padStart(2, "0");

/** The capabilities, numbered, in a plain grid. */
export default function Stack() {
  return (
    <section id={s.id} className="border-y border-line bg-soil">
      <div className={`${COLUMN} py-24 md:py-32`}>
        <h2 className={`${CONDENSED} mb-14 text-[clamp(48px,6vw,96px)] text-bone`}>{s.title}</h2>
        <ol className="grid gap-px border border-line bg-line md:grid-cols-2">
          {s.chapters.map((c, i) => (
            <Reveal key={c.title} delay={i * 80} className="bg-soil">
              <li className="flex h-full flex-col p-8 md:p-10">
                <span className="font-mono text-[13px] text-survey">{pad(i + 1)}</span>
                <h3 className={`${CONDENSED} mt-4 text-4xl font-semibold leading-none text-bone md:text-5xl`}>{c.title}</h3>
                <p className="mt-4 max-w-[440px] text-base leading-relaxed text-bone-muted">{c.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
