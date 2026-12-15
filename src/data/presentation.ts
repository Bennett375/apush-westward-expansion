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
  railroad: string;
  railroadAlt: string;
  closing: string;
  closingAlt: string;
}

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
 * Imagery — Unsplash stock landscape photography (freely usable, atmospheric
 * placeholders, never presented as archival images). Alt texts are copy and
 * live in content.json under `imageryAlt`.
 */
export const imagery: Imagery = {
  hero: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2400&auto=format&fit=crop",
  heroAlt: content.imageryAlt.hero,
  vision:
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1600&auto=format&fit=crop",
  visionAlt: content.imageryAlt.vision,
  movement:
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1800&auto=format&fit=crop",
  movementAlt: content.imageryAlt.movement,
  railroad:
    "https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2000&auto=format&fit=crop",
  railroadAlt: content.imageryAlt.railroad,
  closing:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000&auto=format&fit=crop",
  closingAlt: content.imageryAlt.closing,
};
