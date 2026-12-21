"use client";

import type { PreviewClip } from "@/theme/preview";
import { useMotion } from "./useMedia";

const FILL = "absolute inset-0 h-full w-full object-cover saturate-[.8]";

/** A muted flight loop filling its frame. Reduced motion holds it on its first frame. */
export default function Loop({ clip, alt }: { clip: PreviewClip; alt: string }) {
  const motion = useMotion();
  return motion ? (
    <video src={clip.src} poster={clip.poster} autoPlay muted loop playsInline aria-label={alt} className={FILL} />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element -- static export, pre-graded still
    <img src={clip.poster} alt={alt} className={FILL} />
  );
}
