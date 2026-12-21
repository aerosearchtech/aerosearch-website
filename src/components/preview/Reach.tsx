import Reveal from "@/components/ui/Reveal";
import { previewStack as s } from "@/theme/preview";
import ChapterVisual from "./ChapterVisual";
import { COLUMN, CONDENSED } from "./styles";

const pad = (n: number): string => String(n).padStart(2, "0");

/** The last two capabilities, after the record: who it serves and where it goes next. */
export default function Reach() {
  // Numbered and pictured after the scrolling chapters, so the four still count as one set.
  const first = s.chapters.length;
  return (
    <section className={`${COLUMN} pb-20 md:pb-28`}>
      <div className="grid gap-px border border-line bg-line md:grid-cols-2">
        {s.reach.map((c, i) => (
          <Reveal key={c.title} delay={i * 90} className="bg-night">
            <article className="flex h-full flex-col">
              <div className="transect relative aspect-square overflow-hidden border-b border-line bg-night md:aspect-[4/3]">
                <ChapterVisual chapter={c} />
              </div>
              <div className="p-8 md:p-10">
                <span className="font-mono text-[13px] text-survey">{pad(first + i + 1)}</span>
                <h3 className={`${CONDENSED} mt-4 text-4xl font-semibold leading-none text-bone md:text-5xl`}>
                  {c.title}
                </h3>
                <p className="mt-4 max-w-[440px] text-base leading-relaxed text-bone-muted">{c.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
