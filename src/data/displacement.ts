/**
 * displacement.ts — Chapter Four: TEXT from ./content.json
 * (`displacement.*`); GEOMETRY (homeland shading + removal corridor) stays here.
 */
import { content, type DisplacementStep } from "./content";
import type { LonLat } from "../components/maps/usGeography";

export type { DisplacementStep };

export const displacementSteps: DisplacementStep[] = content.displacement.steps;
export const displacementLabels = content.displacement.labels;

/** Generalized Southeastern homelands (illustrative shading only — NOT boundaries). */
export const HOMELANDS_POLYGON: LonLat[] = [
  [-84.2, 34.8], [-82, 35.6], [-80.2, 35.2], [-79.5, 33.8], [-80.8, 32.6],
  [-82.8, 32], [-84.8, 32.8], [-86.5, 33.8], [-88.2, 34.8], [-88.4, 35.8],
  [-86.2, 36.2], [-84.8, 35.6],
];

/** Generalized northern detachment corridor, Cherokee homelands → Indian Territory. */
export const REMOVAL_ROUTE: LonLat[] = [
  [-84.9, 35.1], [-85.9, 35.9], [-86.9, 36.9], [-88.1, 37.7], [-89.3, 38.4],
  [-90.6, 38.8], [-92, 37.6], [-93.2, 36.2], [-94.6, 35.4], [-95.9, 35.7],
];
