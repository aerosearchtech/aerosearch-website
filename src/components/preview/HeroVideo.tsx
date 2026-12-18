"use client";

import { useEffect, useState } from "react";
import { previewHero, type PreviewClip } from "@/theme/preview";
import { useMotion } from "./useMotion";

const PHONE = "(max-width: 767px)";
const FILL = "absolute inset-0 h-full w-full object-cover";

/**
 * The hero footage, cropped separately for phones and laptops. The poster is
 * plain markup so it paints before any script; the video only mounts once we
 * know which crop the screen needs, so a phone never downloads the wide file.
 */
export default function HeroVideo() {
  const { desktop, mobile } = previewHero.video;
  const motion = useMotion();
  const [clip, setClip] = useState<PreviewClip | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const pick = () => setClip(mq.matches ? mobile : desktop);
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, [desktop, mobile]);

  return (
    // Phones show the portrait crop at its own shape, so the aircraft (low in
    // the frame) lands between the headline and the paragraph, not under it.
    <div className="absolute inset-0 max-md:bottom-auto max-md:aspect-[9/16]" aria-hidden>
      <picture>
        <source media={PHONE} srcSet={mobile.poster} />
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-graded still */}
        <img src={desktop.poster} alt="" className={FILL} />
      </picture>
      {clip && motion && (
        <video key={clip.src} src={clip.src} poster={clip.poster} autoPlay muted loop playsInline className={FILL} />
      )}
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-night md:hidden" />
    </div>
  );
}
