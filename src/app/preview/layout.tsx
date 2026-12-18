import type { Metadata } from "next";
import { brand } from "@/theme/content";

/** Unlisted: the previous design, shared by link for comparison, never indexed. */
export const metadata: Metadata = {
  title: `Previous design · ${brand.full}`,
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
