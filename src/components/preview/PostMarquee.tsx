"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { press } from "@/theme/content";
import { LABEL } from "./styles";
import { useMedia, useMotion } from "./useMedia";

/** Seconds for one full pass of the row on a laptop. */
const PASS = 70;
/** Seconds each post holds on a phone before the next slides in. */
const HOLD = 4;
/** Space between posts in px; matches mr-4 on each figure. */
const GAP = 16;
/** Milliseconds the drift waits while an arrow's slide plays out. */
const SLIDE = 900;

const ARROW = `${LABEL} grid h-9 w-9 place-items-center border border-line text-[13px] text-bone-muted transition-colors hover:border-bone hover:text-bone`;

/**
 * The posts in one scrollable row, so it can be swiped on a phone, scrolled
 * sideways on a trackpad, or stepped with the arrows. On its own it drifts on
 * a laptop and steps one post at a time on a phone. Hovering pauses it; so does
 * a click, or a tap into a post, which moves focus into its frame and blurs
 * the window, the only signal a cross-origin frame gives. A swipe restarts
 * the phone's timer. The row holds
 * two copies, so scrolling past the first jumps back unseen and never ends.
 */
export default function PostMarquee() {
  const row = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  /** Time until which the drift leaves the row to an arrow's slide. */
  const sliding = useRef(0);
  const [held, setHeld] = useState(false);
  const [hovered, setHovered] = useState(false);
  /** Bumped by a touch, so the phone's timer restarts after a swipe. */
  const [touched, setTouched] = useState(0);
  const phone = useMedia("(max-width: 767px)") === true;
  const motion = useMotion();
  const paused = held || hovered;

  /** Keep the scroll inside the first copy; the second only closes the loop. */
  const wrap = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (el.scrollLeft < half) return;
    el.scrollLeft -= half;
    pos.current -= half;
  }, []);

  /** Slide one post forwards or back. */
  const step = useCallback(
    (dir: 1 | -1) => {
      const el = row.current;
      const card = el?.querySelector("figure");
      if (!el || !card) return;
      if (dir < 0 && el.scrollLeft < 1) el.scrollLeft += el.scrollWidth / 2;
      sliding.current = performance.now() + SLIDE;
      el.scrollBy({ left: dir * (card.offsetWidth + GAP), behavior: "smooth" });
    },
    [],
  );

  // Laptop: a slow continuous drift.
  useEffect(() => {
    const el = row.current;
    if (!el || phone || !motion || paused) return;
    let last = performance.now();
    let id = requestAnimationFrame(function tick(now) {
      const speed = el.scrollWidth / 2 / PASS;
      // Pick up where a swipe or arrow left it, not where the drift last was.
      if (Math.abs(el.scrollLeft - pos.current) > 2) pos.current = el.scrollLeft;
      if (now > sliding.current) {
        pos.current += (speed * (now - last)) / 1000;
        el.scrollLeft = pos.current;
        wrap();
      }
      last = now;
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [phone, motion, paused, wrap]);

  // Phone: one post every HOLD seconds.
  useEffect(() => {
    if (!phone || !motion || paused) return;
    const id = window.setInterval(() => step(1), HOLD * 1000);
    return () => window.clearInterval(id);
  }, [phone, motion, paused, step, touched]);

  useEffect(() => {
    const onBlur = () => setHeld(row.current?.contains(document.activeElement) ?? false);
    const onFocus = () => setHeld(false);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const posts = (copy: number) =>
    press.embeds.items.map((item) => (
      <figure
        key={`${item.src}-${copy}`}
        className="mr-4 flex w-[min(400px,calc(100vw-3rem))] shrink-0 snap-start flex-col border border-line bg-night"
      >
        <figcaption className="border-b border-line">
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={copy ? -1 : undefined}
            className={`${LABEL} flex items-center justify-between gap-3 px-4 py-3 text-[10px] text-bone-faint transition-colors hover:text-bone`}
          >
            {item.caption}
            <span aria-hidden>↗</span>
          </a>
        </figcaption>
        <iframe src={item.src} title={item.title} loading="lazy" className="h-[640px] w-full border-0 bg-soil" />
      </figure>
    ));

  return (
    <div className="mt-20">
      <div className="flex items-center justify-between">
        <h3 className={`${LABEL} text-[10px] text-bone-faint`}>{press.embeds.heading}</h3>
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} aria-label="Previous post" className={ARROW}>
            ←
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next post" className={ARROW}>
            →
          </button>
        </div>
      </div>
      <div
        ref={row}
        onScroll={wrap}
        onPointerDown={(e) => (e.pointerType === "mouse" ? setHeld((h) => !h) : setTouched((t) => t + 1))}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="mt-6 flex overflow-x-auto overscroll-x-contain [scrollbar-width:none] max-md:snap-x max-md:snap-mandatory [&::-webkit-scrollbar]:hidden"
      >
        {posts(0)}
        {/* Second copy only closes the loop; screen readers skip it. */}
        <div className="flex" aria-hidden>
          {posts(1)}
        </div>
      </div>
      <a
        href={press.embeds.follow.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${LABEL} mt-6 inline-block text-[11px] text-bone-muted transition-colors hover:text-bone`}
      >
        {press.embeds.follow.label} ↗
      </a>
    </div>
  );
}
