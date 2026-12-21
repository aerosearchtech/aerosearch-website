/**
 * Copy and media for the home page redesign (first reviewed at /preview).
 *
 * Wherever the previous design already says something, this file re-exports
 * it rather than restating it, so the two can only differ in layout.
 */
import { approach, brand, crisis, mission, technology } from "@/theme/content";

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

/** Which drawn plate a capability shows. */
export type PreviewVisual = "swarm" | "fusion" | "gnss" | "mumt" | "services" | "sectors";

export type PreviewChapter = {
  readonly title: string;
  readonly body: string;
  readonly visual: PreviewVisual;
};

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
  kicker: `${brand.product} · ${brand.location}`,
  /** Set line by line; the last carries the accent. */
  lines: ["Drone-based survey", "for suspected"],
  accent: "minefields.",
  body: `${brand.product} maps suspected hazards for specialist review before teams enter the area.`,
  feed: { num: "Feed 01", status: "Field trial · India" },
  video: {
    desktop: { src: `${MEDIA}/hero-desktop.mp4`, poster: `${MEDIA}/hero-desktop.jpg` },
    mobile: { src: `${MEDIA}/hero-mobile.mp4`, poster: `${MEDIA}/hero-mobile.jpg` },
  } satisfies Record<"desktop" | "mobile", PreviewClip>,
  /** The one recognition set under the buttons. */
  marker: "Boeing BUILD 2026 · Winner",
} as const;

export const previewMission = mission;

export const previewStack = {
  id: "technology",
  title: ["Intelligence for", "the missions", "that matter."],
  /** The capabilities read by scrolling; who it serves and where it goes close the page as `reach`. */
  chapters: [
    { ...technology.items[0], visual: "swarm" },
    { ...technology.items[1], visual: "fusion" },
    {
      title: "GPS-denied navigation",
      body: "Holds position and track without satellite positioning, so the survey carries on where GPS is jammed, spoofed or absent.",
      visual: "gnss",
    },
    {
      title: "Manned-unmanned teaming",
      body: "Aircraft that work alongside crewed platforms and ground teams, taking the dull and dangerous legs of the mission.",
      visual: "mumt",
    },
  ] satisfies readonly PreviewChapter[],
  reach: [
    { ...technology.items[2], visual: "services" },
    {
      title: "Applications",
      body:
        "Dual-use by design: humanitarian mine action first, and the same detection stack for port and logistics security, industrial site inspection, and agricultural and wildlife protection.",
      visual: "sectors",
    },
  ] satisfies readonly PreviewChapter[],
  /** Service insignia sit above each name. */
  services: [
    { domain: "Land", name: "Army", logos: [{ src: "/logos/indian-army.png", alt: "Indian Army" }] },
    { domain: "Air", name: "Air Force", logos: [{ src: "/logos/indian-air-force.png", alt: "Indian Air Force" }] },
    {
      domain: "Sea",
      name: "Navy & Coast Guard",
      logos: [
        { src: "/logos/indian-navy.png", alt: "Indian Navy" },
        { src: "/logos/indian-coast-guard.png", alt: "Indian Coast Guard" },
      ],
    },
    {
      domain: "Border",
      name: "Paramilitary forces",
      logos: [
        { src: "/logos/bsf.png", alt: "Border Security Force" },
        { src: "/logos/itbp.png", alt: "Indo-Tibetan Border Police" },
        { src: "/logos/ssb.png", alt: "Sashastra Seema Bal" },
        { src: "/logos/assam-rifles.png", alt: "Assam Rifles" },
      ],
    },
  ],
  /** The first is the lead application and is set larger. */
  sectors: ["Humanitarian mine action", "Ports & logistics", "Industrial inspection", "Agriculture & wildlife"],
  fusionChannels: ["Channel A", "Channel B", "Channel C", "Fused"],
  fusionLabel: "Three noisy sensor channels merging into one clean contact",
  gnss: {
    label: "A planned survey track held on board after satellite positioning drops out",
    lost: "GNSS lost",
    planned: "Planned track",
    held: "Held on board",
  },
  mumt: {
    label: "One crewed platform tasking three aircraft and a ground team",
    crewed: "Crewed platform",
    team: "Ground team",
  },
  illustrative: "Illustrative",
} as const;

export const previewClearLandMine = {
  id: "clearlandmine",
  crisis,
  approach,
  steps: [
    { step: "Survey", title: "The aircraft surveys the suspected area" },
    { step: "Detect", title: "AI-assisted detection flags suspected hazards" },
    { step: "Map", title: "Flagged locations go to specialists for review" },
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
