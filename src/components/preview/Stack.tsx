import Reveal from "@/components/ui/Reveal";
import { previewStack as s } from "@/theme/preview";
import StackIcon from "./StackIcon";
import { COLUMN, CONDENSED } from "./styles";

const pad = (n: number): string => String(n).padStart(2, "0");

/** The capabilities, numbered, each with its glyph. */
export default function Stack() {
  return (
    <section id={s.id} className="border-y border-line bg-soil">
      <div className={`${COLUMN} py-24 md:py-32`}>
        <h2 className={`${CONDENSED} mb-14 text-[clamp(48px,6vw,96px)] text-bone`}>{s.title}</h2>
        <ol className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {s.chapters.map((c, i) => (
            <Reveal key={c.title} delay={i * 80} className="bg-soil">
              <li className="flex h-full flex-col p-6 md:p-10">
                <span className="font-mono text-[13px] text-survey">{pad(i + 1)}</span>
                <StackIcon name={c.icon} className="mt-8 h-14 w-14 text-survey md:h-20 md:w-20" />
                <h3 className={`${CONDENSED} mt-8 text-2xl font-semibold leading-none text-bone md:text-4xl`}>{c.title}</h3>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
