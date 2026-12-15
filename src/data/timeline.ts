/**
 * timeline.ts — typed loader + helpers for the Chapter Six capstone
 * chronology (1862–1890). Event copy lives in ./content.json under
 * `capstone.events`; heading/labels under `capstone` / `capstone.ui`.
 */
import { content, type TimelineEvent } from "./content";

export type { TimelineEvent };

export const timelineEvents: TimelineEvent[] = content.capstone.events;

/** Scrubber bounds derived from the data — no hard-coded years in the UI. */
export const timelineStart = Math.min(...timelineEvents.map((e) => e.year));
export const timelineEnd = Math.max(...timelineEvents.map((e) => e.endYear ?? e.year));

export function yearToPercent(year: number): number {
  const span = timelineEnd - timelineStart || 1;
  return Math.min(100, Math.max(0, ((year - timelineStart) / span) * 100));
}

export function nearestEvent(year: number): TimelineEvent {
  return timelineEvents.reduce((best, event) =>
    Math.abs(event.year - year) < Math.abs(best.year - year) ? event : best,
  timelineEvents[0]);
}

export function formatYear(event: TimelineEvent): string {
  if (event.displayYear) return event.displayYear;
  return event.endYear ? `${event.year}–${event.endYear}` : `${event.year}`;
}
