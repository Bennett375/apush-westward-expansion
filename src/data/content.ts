/**
 * content.ts — typed access to the project's single text file.
 *
 * ALL website copy lives in ./content.json (edit text there, like an essay).
 * This module gives that JSON a TypeScript shape so components get checked
 * key access. Geometry (map coordinates/shapes) deliberately stays in
 * code — see components/maps/usGeography.ts and data/migrations.ts.
 */
import raw from "./content.json";

export interface NavLink {
  label: string;
  href: string;
}

export interface ChapterCopy {
  eyebrow: string;
  duration: string;
  title: string;
  lead: string;
  body: string;
  pullLine?: string;
  captionLeft?: string;
  captionRight?: string;
  interactiveHint?: string;
  caption?: string;
  bannerCaption?: string;
}

export interface ExpansionEvent {
  id: string;
  year: number;
  displayYear?: string;
  title: string;
  shortTitle: string;
  regionId: string | null;
  description: string;
  significance: string;
}

export interface MigrationRouteText {
  id: string;
  name: string;
  fromLabel: string;
  toLabel: string;
  who: string;
  why: string;
  transformation: string;
}

export interface DisplacementStep {
  id: string;
  index: string;
  title: string;
  body: string;
  emphasis: "homelands" | "policy" | "route" | "consequences";
}

export interface SlaveryEvent {
  id: string;
  year: string;
  title: string;
  body: string;
  balance: "preserved" | "strained" | "broken";
  balanceLabel: string;
  missouriLineInForce: boolean;
}

export interface TimelineEvent {
  id: string;
  year: number;
  endYear?: number;
  displayYear?: string;
  title: string;
  shortTitle: string;
  period: string;
  category: string;
  region: string;
  summary: string;
  note: string;
}

export interface Content {
  _about: string;
  site: {
    pageTitle: string;
    pageDescription: string;
    skipLink: string;
    wordmark: string;
    wordmarkSuffix: string;
    navLinks: NavLink[];
    primaryCta: NavLink;
    secondaryCta: NavLink;
    navAria: {
      primary: string;
      mobile: string;
      homeSuffix: string;
      openMenu: string;
      closeMenu: string;
    };
    footer: {
      navLabel: string;
      tagline: string;
      sourcesLink: string;
      builtWith: string;
      copyrightTemplate: string;
    };
  };
  hero: {
    titleTop: string;
    titleBottom: string;
    eyebrow: string;
    subtitle: string;
    description: string;
    coordinates: string;
    sectionAriaLabel: string;
    scrollLabel: string;
    metaBarLabels: string[];
  };
  meta: {
    subject: string;
    period: string;
    format: string;
    status: string;
    geography: string;
    region: string;
  };
  chapters: {
    vision: ChapterCopy;
    acquiring: ChapterCopy;
    movement: ChapterCopy;
    humanCost: ChapterCopy;
    slavery: ChapterCopy;
    continental: ChapterCopy;
  };
  expansionMap: {
    mapAriaTemplate: string;
    contextLabels: { mexico: string; britishNorthAmerica: string; north: string };
    regionLabels: Record<string, string>;
    sliderGroupLabel: string;
    sliderAriaLabel: string;
    sliderHint: string;
    valueTextTemplate: string;
    milestonesGroupLabel: string;
    legendGroupLabel: string;
    events: ExpansionEvent[];
  };
  migrations: {
    groupLabel: string;
    mapAriaTemplate: string;
    trailheadLabel: string;
    panelLabels: { who: string; why: string; transformed: string };
    routes: MigrationRouteText[];
  };
  displacement: {
    stepsGroupLabel: string;
    mapAria: string;
    labels: {
      mississippi: string;
      homelands: string;
      indianTerritory: string;
      oklahomaNote: string;
      removalAuthorized: string;
    };
    stepPrefix: string;
    steps: DisplacementStep[];
  };
  slavery: {
    ui: {
      stepsGroupLabel: string;
      balanceHeading: string;
      balanceSegments: string[];
      diagramTitle: string;
      northLabel: string;
      southLabel: string;
      repealedLabel: string;
      mississippiLabel: string;
      territoryLabel: string;
      ariaInForce: string;
      ariaRepealed: string;
    };
    events: SlaveryEvent[];
  };
  capstone: {
    eyebrow: string;
    title: string;
    chipLabel: string;
    footNote: string;
    ui: {
      previous: string;
      nextEvent: string;
      scrubberGroupLabel: string;
      scrubberAriaLabel: string;
      sliderHint: string;
      milestonesGroupLabel: string;
      valueTextTemplate: string;
    };
    events: TimelineEvent[];
  };
  sources: {
    eyebrow: string;
    heading: string;
    items: Array<{ name: string; href: string; note: string }>;
  };
  closing: {
    eyebrow: string;
    heading: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    note: string;
  };
  ornaments: { compassNorth: string };
  imageryAlt: {
    hero: string;
    vision: string;
    movement: string;
    railroad: string;
    closing: string;
    handcart: string;
    trailOfTears: string;
  };
  imageryCaptions: {
    americanProgress: string;
    southPlatte: string;
    trailOfTears: string;
    promontoryMeeting: string;
  };
}

export const content = raw as unknown as Content;

/** Fill "{key}" placeholders in a JSON template string. */
export function fillTemplate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}
