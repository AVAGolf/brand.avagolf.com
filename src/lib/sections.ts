export type SectionGroup = "Core Identity" | "Brand Elements" | "Communication";

export interface Section {
  slug: string;
  title: string;
  group: SectionGroup;
  /** One line on what the page covers. /llms.txt lists it after the link. */
  description: string;
}

export const sections: Section[] = [
  {
    slug: "",
    title: "Brand Guidelines",
    group: "Core Identity",
    description: "what the guidelines cover and how to use them",
  },
  {
    slug: "logo-marks",
    title: "Logo Marks",
    group: "Core Identity",
    description: "the six-lockup logo family, color and background variants, clearspace, logo don'ts, and downloads",
  },
  {
    slug: "colors",
    title: "Colors",
    group: "Core Identity",
    description: "primary and secondary palettes with HEX and CMYK values, and the colors used in the app",
  },
  {
    slug: "typography",
    title: "Typography",
    group: "Core Identity",
    description: "the three typefaces, where each is used, and the weights available",
  },
  {
    slug: "assets",
    title: "Assets",
    group: "Brand Elements",
    description: "background imagery, the green overlay texture, and halftones, with usage guidance and downloads",
  },
  {
    slug: "application",
    title: "Application",
    group: "Brand Elements",
    description: "approved product screenshots (Swing Analyzer, Course Strategy, Ghost Mode, dispersion and putting charts, coach notes) with embed code and downloads",
  },
  {
    slug: "video",
    title: "Video",
    group: "Brand Elements",
    description: "the AVA Golf explainer video and the AVA Golf for Coaches video, each with its embed code",
  },
  {
    slug: "coach",
    title: "Coach",
    group: "Brand Elements",
    description: "AVA Golf for Coaches: descriptions, key facts, audience, logo, banners, app screens and video for media",
  },
  {
    slug: "overview",
    title: "Overview",
    group: "Communication",
    description: "tagline, short and full descriptions, key facts, what/how/why, and name use",
  },
  {
    slug: "values",
    title: "Values",
    group: "Communication",
    description: "precision, discipline, and calibration",
  },
  {
    slug: "pillars",
    title: "Pillars",
    group: "Communication",
    description: "data with direction, personalized progression, and mastery without guesswork",
  },
  {
    slug: "voice",
    title: "Voice",
    group: "Communication",
    description: "intelligent, confident, and grounded",
  },
  {
    slug: "audience",
    title: "Audience",
    group: "Communication",
    description: "the golfers, coaches and academies AVA Golf is built for, and what it is not",
  },
];

export const groupOrder: SectionGroup[] = [
  "Core Identity",
  "Brand Elements",
  "Communication",
];

export function sectionsByGroup(): Record<SectionGroup, Section[]> {
  return groupOrder.reduce(
    (acc, g) => {
      acc[g] = sections.filter((s) => s.group === g);
      return acc;
    },
    {} as Record<SectionGroup, Section[]>,
  );
}

export function getAdjacent(slug: string) {
  const i = sections.findIndex((s) => s.slug === slug);
  return {
    prev: i > 0 ? sections[i - 1] : null,
    next: i >= 0 && i < sections.length - 1 ? sections[i + 1] : null,
    current: i >= 0 ? sections[i] : null,
  };
}

/** The page's path, with the trailing slash every internal link carries. */
export function sectionHref(s: Pick<Section, "slug">): string {
  return s.slug ? `/${s.slug}/` : "/";
}

/**
 * The page's Markdown twin, written next to the HTML at build time
 * (src/integrations/markdownTwins.ts): /voice/ -> /voice.md, / -> /index.md.
 */
export function markdownHref(s: Pick<Section, "slug">): string {
  return `/${s.slug || "index"}.md`;
}
