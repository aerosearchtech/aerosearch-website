import type { Metadata } from "next";
import { brand } from "@/theme/content";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";

/** Unlisted: shared by link for review, never indexed. */
export const metadata: Metadata = {
  title: `Redesign preview · ${brand.full}`,
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
