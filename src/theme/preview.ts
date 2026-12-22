/**
 * Copy and media for the home page redesign (first reviewed at /preview).
 *
 * Wherever the previous design already says something, this file re-exports
 * it rather than restating it, so the two can only differ in layout.
 */
import { approach, brand, contact, crisis, horizon, mission, technology } from "@/theme/content";

/** Where the edited footage lives under public/. */
const MEDIA = "/preview";

export type PreviewFeed = {
  readonly num: string;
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

/** The glyph drawn beside each capability; see StackIcon. */
export type StackIconName = "swarm" | "fusion" | "gnss" | "mumt";

/** A closing card and the typographic plate it carries. */
export type PreviewReach = PreviewChapter & { readonly visual: "services" | "sectors" };

const feedClip = (n: string): PreviewClip => ({
  src: `${MEDIA}/feeds/feed-${n}.mp4`,
  poster: `${MEDIA}/feeds/feed-${n}.jpg`,
});

export const previewNav = {
  links: [
    { label: brand.product, href: "#clearlandmine" },
    { label: "Technology", href: "#technology" },
    { label: "Field Trials", href: "#field" },
    { label: "Company", href: "#press" },
  ],
  cta: { label: "Contact", href: "#contact" },
} as const;

export const previewHero = {
  /** One word to a line; the last carries the accent. */
  lines: ["Autonomous", "threat", "prediction."],
  video: {
    desktop: { src: `${MEDIA}/hero-desktop.mp4`, poster: `${MEDIA}/hero-desktop.jpg` },
    mobile: { src: `${MEDIA}/hero-mobile.mp4`, poster: `${MEDIA}/hero-mobile.jpg` },
  } satisfies Record<"desktop" | "mobile", PreviewClip>,
} as const;

export const previewMission = {
  ...mission,
  /** Set as one line; the accent closes it. */
  title: "Yes, we are in the business of",
  accent: "saving lives.",
} as const;

export const previewStack = {
  id: "technology",
  title: "Technology",
  /** The capabilities; who it serves and where it goes close the page as `reach`. */
  chapters: [
    { title: technology.items[0].title, icon: "swarm" },
    { title: technology.items[1].title, icon: "fusion" },
    { title: "GPS-denied navigation", icon: "gnss" },
    { title: "Manned-unmanned teaming", icon: "mumt" },
  ] satisfies readonly { title: string; icon: StackIconName }[],
  reach: [
    { ...technology.items[2], visual: "services" },
    {
      title: "Applications",
      body:
        "Dual-use by design: the same detection stack for port and logistics security, industrial site inspection, and agricultural and wildlife protection.",
      visual: "sectors",
    },
  ] satisfies readonly PreviewReach[],
  /** The three services' insignia, set in one row over a single caption. */
  services: {
    caption: "Armed forces",
    logos: [
      { src: "/logos/indian-army.png", alt: "Indian Army" },
      { src: "/logos/indian-air-force.png", alt: "Indian Air Force" },
      { src: "/logos/indian-navy.png", alt: "Indian Navy" },
    ],
  },
  sectors: ["Ports & logistics", "Industrial inspection", "Agriculture & wildlife"],
} as const;

/** The road ahead, named and nothing more. */
export const previewHorizon = {
  id: horizon.id,
  kicker: horizon.kicker,
  title: "Threat prediction platform.",
} as const;

export const previewClearLandMine = {
  id: "clearlandmine",
  crisis,
  approach,
  /** Footage behind the approach band, full-bleed as in the hero. */
  clip: { src: `${MEDIA}/sky.mp4`, poster: `${MEDIA}/sky.jpg` } satisfies PreviewClip,
  clipAlt: "Hexacopter overhead against open sky",
  steps: [
    { step: "Survey", title: "The aircraft surveys the suspected area" },
    { step: "Detect", title: "AI-assisted detection flags suspected hazards" },
    { step: "Neutralize", title: "Autonomous neutralization" },
  ],
  /** One accent per figure, in step with the stats, so the four do not read as one block. */
  statTones: [
    { text: "text-survey", bar: "bg-survey" },
    { text: "text-bone", bar: "bg-bone" },
    { text: "text-signal", bar: "bg-signal" },
    { text: "text-signal", bar: "bg-signal-dim" },
  ],
} as const;

export const previewField = {
  id: "field",
  title: "Field trials across terrains.",
  feeds: [
    { num: "Feed 02", ...feedClip("02"), alt: "Hexacopter in flight over open ground at dusk" },
    { num: "Feed 03", ...feedClip("03"), alt: "Hexacopter over a rutted dirt track" },
    { num: "Feed 04", ...feedClip("04"), alt: "Aircraft hovering low over sand" },
    { num: "Feed 05", ...feedClip("05"), alt: "Aircraft above crops" },
    { num: "Feed 06", ...feedClip("06"), alt: "Hexacopter hovering low over grass at dusk" },
    { num: "Feed 07", ...feedClip("07"), alt: "Aircraft over an open field" },
  ] satisfies readonly PreviewFeed[],
} as const;

export const previewContact = {
  id: contact.id,
  title: "Get in touch.",
  /** The button and the QR lead to the same page. */
  link: { label: "Connect with us", href: "https://aerosearchtech.carrd.co/" },
  /** Shown on a laptop only; a phone cannot scan its own screen. */
  qr: { src: "/contact-qr.svg", alt: "QR code linking to aerosearchtech.carrd.co", caption: "Scan to connect" },
} as const;
