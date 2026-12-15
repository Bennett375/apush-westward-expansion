/**
 * expansion.ts — typed loader + helpers for Chapter Two events.
 * Event copy lives in ./content.json under `expansionMap.events`.
 * Region ids there must match TERRITORY_REGIONS in components/maps/usGeography.ts.
 */
import { content, type ExpansionEvent } from "./content";

export type { ExpansionEvent };

export const expansionEvents: ExpansionEvent[] = content.expansionMap.events;

export const expansionStart = 1803;
export const expansionEnd = 1853;

export function nearestExpansionEvent(year: number): ExpansionEvent {
  return expansionEvents.reduce((best, event) =>
    Math.abs(event.year - year) < Math.abs(best.year - year) ? event : best,
  expansionEvents[0]);
}

export function formatExpansionYear(event: ExpansionEvent): string {
  return event.displayYear ?? `${event.year}`;
}
