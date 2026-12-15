/**
 * slavery.ts — typed loader for Chapter Five.
 * Event copy + diagram/balance labels live in ./content.json under
 * `slavery.*`. The balance meter is qualitative (Preserved / Strained /
 * Broken) — no state counts are charted, to avoid implying false precision.
 */
import { content, type SlaveryEvent } from "./content";

export type { SlaveryEvent };

export const slaveryEvents: SlaveryEvent[] = content.slavery.events;
export const slaveryUi = content.slavery.ui;
