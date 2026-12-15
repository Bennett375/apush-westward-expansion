/**
 * presentation.ts — site identity assembled from ./content.json.
 * All words live in content.json (`site`, `hero`, `meta`, `closing`,
 * `imageryAlt`); only image URLs (assets, not text) are defined here.
 */
import { content } from "./content";

export interface Imagery {
  hero: string;
  heroAlt: string;
  vision: string;
  visionAlt: string;
  movement: string;
  movementAlt: string;
  handcart: string;
  handcartAlt: string;
  trailOfTears: string;
  trailOfTearsAlt: string;
  railroad: string;
  railroadAlt: string;
  closing: string;
  closingAlt: string;
}

const base = import.meta.env.BASE_URL;

export const presentation = {
  pageTitle: content.site.pageTitle,
  pageDescription: content.site.pageDescription,
  skipLink: content.site.skipLink,

  wordmark: content.site.wordmark,
  wordmarkSuffix: content.site.wordmarkSuffix,

  heroTitleTop: content.hero.titleTop,
  heroTitleBottom: content.hero.titleBottom,
  heroEyebrow: content.hero.eyebrow,
  heroSubtitle: content.hero.subtitle,
  heroDescription: content.hero.description,
  heroCoordinates: content.hero.coordinates,

  closingHeading: content.closing.heading,
  closingBody: content.closing.body,

  meta: content.meta,

  navLinks: content.site.navLinks,
  primaryCta: content.site.primaryCta,
  secondaryCta: content.site.secondaryCta,
};

/**
 * Imagery — supplied historical images in public/images/ (optimized copies),
 * plus the closing Unsplash landscape. Alt texts and captions are copy and
 * live in content.json (`imageryAlt`, `imageryCaptions`). Paths are prefixed
 * with Astro's BASE_URL so they resolve under a GitHub Pages subpath.
 */
export const imagery: Imagery = {
  hero: `${base}images/emigrants-print.jpg`,
  heroAlt: content.imageryAlt.hero,
  vision: `${base}images/american-progress.jpg`,
  visionAlt: content.imageryAlt.vision,
  movement: `${base}images/south-platte-jackson.jpg`,
  movementAlt: content.imageryAlt.movement,
  handcart: `${base}images/handcart-pioneers.jpg`,
  handcartAlt: content.imageryAlt.handcart,
  trailOfTears: `${base}images/trail-of-tears.jpg`,
  trailOfTearsAlt: content.imageryAlt.trailOfTears,
  railroad: `${base}images/promontory-meeting.jpg`,
  railroadAlt: content.imageryAlt.railroad,
  closing:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000&auto=format&fit=crop",
  closingAlt: content.imageryAlt.closing,
};

/** Plate captions for the supplied images (from content.json). */
export const plateCaptions = content.imageryCaptions;
