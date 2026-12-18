"use client";

import { useEffect, useRef, useState } from "react";
import { previewStack as s } from "@/theme/preview";
import ChapterVisual from "./ChapterVisual";
import { COLUMN, CONDENSED, GLASS, LABEL } from "./styles";
import { useMedia } from "./useMedia";

const WIDE = "(min-width: 1024px)";
const PLATE = "transect relative overflow-hidden border border-line bg-night";
const pad = (n: number): string => String(n).padStart(2, "0");

/**
 * Four capabilities, read by scrolling. On a laptop the plate stays pinned and
 * changes as each chapter crosses the middle of the screen; on a phone every
 * chapter carries its own plate, so nothing needs a tap.
 */
export default function Stack() {
  const wide = useMedia(WIDE);
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (!wide) return;
    // The chapter under the middle of the screen owns the plate.
    const pick = () => {
      const mid = window.innerHeight / 2;
      const i = items.current.findIndex((el) => {
        const r = el?.getBoundingClientRect();
        return r !== undefined && r.top <= mid && r.bottom > mid;
      });
      if (i >= 0) setActive(i);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    return () => window.removeEventListener("scroll", pick);
  }, [wide]);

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

        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <ol>
            {s.chapters.map((c, i) => {
              const dim = wide === true && i !== active;
              return (
                <li
                  key={c.title}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  className={`border-t border-line py-10 transition-opacity duration-500 lg:flex lg:min-h-[70vh] lg:flex-col lg:justify-center ${
                    dim ? "opacity-35" : "opacity-100"
                  }`}
                >
                  <span className={`font-mono text-[13px] ${dim ? "text-bone-muted" : "text-survey"}`}>{pad(i + 1)}</span>
                  <h3 className={`${CONDENSED} mt-4 text-4xl font-semibold leading-none text-bone md:text-5xl`}>{c.title}</h3>
                  <p className="mt-4 max-w-[440px] text-base leading-relaxed text-bone-muted">{c.body}</p>
                  {wide === false && (
                    <div className={`${PLATE} mt-8 aspect-[4/3]`}>
                      <ChapterVisual index={i} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {wide && (
            <div>
              <div className={`${PLATE} sticky top-[calc(50vh-224px)] h-[520px]`}>
                <ChapterVisual index={active} />
                <p className={`${LABEL} ${GLASS} pointer-events-none absolute bottom-5 left-5 px-3 py-2 text-[11px] text-bone-soft`}>
                  {s.illustrative} · {pad(active + 1)} / {pad(s.chapters.length)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
