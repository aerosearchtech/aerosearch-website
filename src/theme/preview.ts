/**
 * Copy and media for the home page redesign (first reviewed at /preview).
 *
 * Wherever the previous design already says something, this file re-exports
 * it rather than restating it, so the two can only differ in layout.
 */
import { approach, brand, crisis, hero, mission, technology } from "@/theme/content";

/** Where the edited footage lives under public/. */
const MEDIA = "/preview";

export type PreviewFeed = {
  readonly num: string;
  readonly label: string;
  readonly src: string;
  readonly poster: string;
  readonly alt: string;
};

/** One crop of the hero footage and its first frame. */
export type PreviewClip = {
  readonly src: string;
  readonly poster: string;
};

export type PreviewChapter = {
  readonly title: string;
  readonly body: string;
};

export const previewNav = {
  links: [
    { label: "Technology", href: "#technology" },
    { label: brand.product, href: "#clearlandmine" },
    { label: "Field", href: "#field" },
    { label: "Press", href: "#press" },
  ],
  cta: { label: "Talk to us", href: "#contact" },
} as const;

export const previewHero = {
  kicker: `${hero.kicker} · ${brand.location}`,
  /** One word to a line; the last carries the accent. */
  lines: ["Autonomous", "threat"],
  accent: "prediction.",
  body: hero.body,
  primary: { label: "Our technology", href: "#technology" },
  secondary: { label: "Watch it fly", href: "#field" },
  feed: { num: "Feed 01", status: "Field trial · India" },
  video: {
    desktop: { src: `${MEDIA}/hero-desktop.mp4`, poster: `${MEDIA}/hero-desktop.jpg` },
    mobile: { src: `${MEDIA}/hero-mobile.mp4`, poster: `${MEDIA}/hero-mobile.jpg` },
  } satisfies Record<"desktop" | "mobile", PreviewClip>,
  /** Recognitions a reader can check, set as a strip under the footage. */
  proof: [
    "Boeing BUILD 2026 · Winner",
    "DPIIT-recognised",
    "Startup India Seed Fund",
    "nasscom DeepTech Club",
    "Designed & built in India",
  ],
} as const;

export const previewMission = mission;

export const previewStack = {
  id: "technology",
  title: ["Intelligence for", "the missions", "that matter."],
  /** The two capabilities read by scrolling; the other two close the page as `reach`. */
  chapters: technology.items.slice(0, 2) satisfies readonly PreviewChapter[],
  reach: technology.items.slice(2) satisfies readonly PreviewChapter[],
  services: [
    { domain: "Land", name: "Army" },
    { domain: "Air", name: "Air Force" },
    { domain: "Sea", name: "Navy & Coast Guard" },
    { domain: "Border", name: "Paramilitary forces" },
  ],
  sectors: ["Ports & logistics", "Industrial inspection", "Agriculture & wildlife"],
  fusionChannels: ["Channel A", "Channel B", "Channel C", "Fused"],
  fusionLabel: "Three noisy sensor channels merging into one clean contact",
  illustrative: "Illustrative",
} as const;

export const previewClearLandMine = {
  id: "clearlandmine",
  crisis,
  approach,
} as const;

export const previewField = {
  id: "field",
  title: "From the field.",
  feeds: [
    { num: "Feed 02", label: "Dusk sortie", src: `${MEDIA}/feeds/feed-02.mp4`, poster: `${MEDIA}/feeds/feed-02.jpg`, alt: "Hexacopter in flight over open ground at dusk" },
    { num: "Feed 03", label: "Broken ground", src: `${MEDIA}/feeds/feed-03.mp4`, poster: `${MEDIA}/feeds/feed-03.jpg`, alt: "Hexacopter over a rutted dirt track" },
    { num: "Feed 04", label: "Sand", src: `${MEDIA}/feeds/feed-04.mp4`, poster: `${MEDIA}/feeds/feed-04.jpg`, alt: "Aircraft hovering low over sand" },
    { num: "Feed 05", label: "Cropland", src: `${MEDIA}/feeds/feed-05.mp4`, poster: `${MEDIA}/feeds/feed-05.jpg`, alt: "Aircraft above crops" },
    { num: "Feed 06", label: "Low hover", src: `${MEDIA}/feeds/feed-06.mp4`, poster: `${MEDIA}/feeds/feed-06.jpg`, alt: "Hexacopter hovering low over grass at dusk" },
    { num: "Feed 07", label: "Open field", src: `${MEDIA}/feeds/feed-07.mp4`, poster: `${MEDIA}/feeds/feed-07.jpg`, alt: "Aircraft over an open field" },
  ] satisfies readonly PreviewFeed[],
} as const;
