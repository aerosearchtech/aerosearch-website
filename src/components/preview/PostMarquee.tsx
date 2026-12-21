"use client";

import { useEffect, useRef, useState } from "react";
import { press } from "@/theme/content";
import { LABEL } from "./styles";
import { useMedia, useMotion } from "./useMedia";

/** Seconds for one full pass of the row on a laptop. */
const PASS = 70;
/** Seconds each post holds on a phone before the next slides in. */
const HOLD = 4;
/** One card plus its gap; must match the figure's w-[330px] mr-4. */
const CARD = "(330px + 1rem)";
/** Soft edges, so posts drift in and out rather than being cut. */
const FADE = "linear-gradient(90deg, transparent, black 4%, black 96%, transparent)";

/**
 * The posts in one row. On a laptop it drifts continuously; on a phone it
 * steps one post at a time. Hovering pauses it; so does a tap, including a tap
 * into a post, which moves focus into its frame and blurs the window, the only
 * signal a cross-origin frame gives. Reduced motion leaves a row to swipe.
 */
export default function PostMarquee() {
  const track = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const phone = useMedia("(max-width: 767px)") === true;
  const motion = useMotion();
  const count = press.embeds.items.length;
  const [step, setStep] = useState(0);
  const [snap, setSnap] = useState(false);

  // Phone: advance one post every HOLD seconds while not held.
  useEffect(() => {
    if (!phone || !motion || held) return;
    const id = window.setInterval(() => setStep((s) => s + 1), HOLD * 1000);
    return () => window.clearInterval(id);
  }, [phone, motion, held]);

  // After sliding onto the copy of the first post, jump back without a transition.
  useEffect(() => {
    if (!snap) return;
    const id = requestAnimationFrame(() => setSnap(false));
    return () => cancelAnimationFrame(id);
  }, [snap]);

  const onSlid = () => {
    if (step < count) return;
    setSnap(true);
    setStep(0);
  };

  useEffect(() => {
    const onBlur = () => setHeld(track.current?.contains(document.activeElement) ?? false);
    const onFocus = () => setHeld(false);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const row = (copy: number) =>
    press.embeds.items.map((item) => (
      <figure key={`${item.src}-${copy}`} className="mr-4 flex w-[330px] shrink-0 flex-col border border-line bg-night">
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
        <iframe src={item.src} title={item.title} loading="lazy" className="h-[560px] w-full border-0 bg-soil" />
      </figure>
    ));

  return (
    <div className="mt-20">
      <h3 className={`${LABEL} text-[10px] text-bone-faint`}>{press.embeds.heading}</h3>
      <div
        className="group mt-6 overflow-hidden motion-reduce:overflow-x-auto"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }}
      >
        <div
          ref={track}
          onPointerDown={() => setHeld((h) => !h)}
          onTransitionEnd={onSlid}
          style={
            phone && motion
              ? { transform: `translateX(calc(${-step} * ${CARD}))`, transition: snap ? "none" : "transform 0.7s ease" }
              : { animationDuration: `${PASS}s` }
          }
          className={`flex w-max md:animate-marquee md:group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
            held ? "[animation-play-state:paused]" : ""
          }`}
        >
          {row(0)}
          {/* Second copy only closes the loop; screen readers skip it. */}
          <div className="flex" aria-hidden>
            {row(1)}
          </div>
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
