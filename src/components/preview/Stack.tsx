"use client";

import { useState } from "react";
import { previewStack as s } from "@/theme/preview";
import ChapterVisual from "./ChapterVisual";
import { COLUMN, CONDENSED, LABEL } from "./styles";

const pad = (n: number): string => String(n).padStart(2, "0");

/** Four capabilities as chapters: pick one and the plate beside it changes. */
export default function Stack() {
  const [active, setActive] = useState(0);

  return (
    <section id={s.id} className="border-y border-line bg-soil">
      <div className={`${COLUMN} py-24 md:py-32`}>
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${CONDENSED} text-[clamp(48px,6vw,96px)] leading-[0.9] text-bone`}>
            {s.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="max-w-[380px] leading-relaxed text-bone-muted">{s.note}</p>
        </div>

        <div className="flex flex-wrap items-stretch gap-10">
          <ol className="flex min-w-0 flex-[1_1_380px] flex-col border-t border-line">
            {s.chapters.map((c, i) => (
              <li key={c.title} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`flex w-full gap-6 px-2 py-7 text-left transition-[opacity,background-color] hover:bg-night ${
                    i === active ? "opacity-100" : "opacity-50"
                  }`}
                >
                  <span className={`font-mono text-[13px] pt-2 ${i === active ? "text-survey" : "text-bone-muted"}`}>{pad(i + 1)}</span>
                  <span className="flex flex-col gap-2.5">
                    <span className={`${CONDENSED} text-4xl font-semibold leading-none text-bone`}>{c.title}</span>
                    <span className="max-w-[420px] text-[15px] leading-relaxed text-bone-muted">{c.body}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="transect relative min-h-[420px] min-w-0 flex-[999_1_560px] overflow-hidden border border-line bg-night md:min-h-[520px]">
            <ChapterVisual index={active} />
            <p className={`${LABEL} pointer-events-none absolute bottom-5 left-6 text-[11px] text-bone-muted`}>
              {s.illustrative} · {pad(active + 1)} / {pad(s.chapters.length)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
