import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  formatYear,
  nearestEvent,
  timelineEnd,
  timelineEvents,
  timelineStart,
  yearToPercent,
} from "../../data/timeline";
import SectionHeading from "../ui/SectionHeading";
import { content, fillTemplate } from "../../data/content";

/**
 * Interactive chronology — draggable scrubber + milestone navigation.
 *
 * Interaction model:
 *  - A native <input type="range"> spans the full era. Scrubbing (mouse,
 *    touch, or arrow keys) moves continuously; the NEAREST milestone becomes
 *    active and drives the year display + detail panel.
 *  - Milestone markers on the track show position; the button row below the
 *    track offers direct, keyboard-focusable selection of any event.
 *  - All event content comes from src/data/timeline.ts — swap/replace that
 *    data to change the chronology without touching this component.
 */
interface TimelineProps {
  eyebrow?: string;
  title?: string;
  chipLabel?: string;
  footNote?: string;
  id?: string;
  /** Padding classes for the root region (defaults to full-section padding). */
  padClass?: string;
}

export default function Timeline({
  eyebrow = content.capstone.eyebrow,
  title = content.capstone.title,
  chipLabel = content.capstone.chipLabel,
  footNote = content.capstone.footNote,
  id = "timeline",
  padClass = "py-24 sm:py-32",
}: TimelineProps) {
  const reduce = useReducedMotion();
  const [year, setYear] = useState(timelineStart);

  const selected = useMemo(() => nearestEvent(year), [year]);
  const selectedIndex = timelineEvents.findIndex((e) => e.id === selected.id);
  const scrubPercent = yearToPercent(year);

  const selectIndex = (index: number) => {
    const wrapped = (index + timelineEvents.length) % timelineEvents.length;
    setYear(timelineEvents[wrapped].year);
  };

  const detailMotion = {
    initial: { opacity: 0, x: reduce ? 0 : 18 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: reduce ? 0 : -14 },
    transition: { duration: reduce ? 0.01 : 0.38, ease: [0.22, 1, 0.36, 1] as const },
  };

  const decadeTicks = useMemo(() => {
    const ticks: number[] = [];
    for (let y = Math.ceil(timelineStart / 10) * 10; y <= timelineEnd; y += 10) ticks.push(y);
    return ticks;
  }, []);

  return (
    <div id={id} role="region" aria-label={title} className={`relative overflow-hidden bg-ink ${padClass}`}>
      <div className="cartographic-grid absolute inset-0" aria-hidden="true" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={eyebrow} headingLevel={3}>
            <span id={`${id}-heading`}>{title}</span>
          </SectionHeading>
          <p className="mb-2 flex items-center gap-3 border border-copper/50 px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest2 text-copperlight">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-copper" aria-hidden="true" />
            {chipLabel}
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Changing year + title */}
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={selected.id} {...detailMotion}>
                <p className="font-display text-[clamp(4.25rem,10vw,8rem)] font-light leading-none tracking-tight text-paper">
                  {formatYear(selected)}
                </p>
                <h3 className="mt-4 font-display text-3xl font-light italic leading-tight text-sand sm:text-4xl">
                  {selected.title}
                </h3>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[selected.period, selected.category].map((chip) => (
                    <span
                      key={chip}
                      className="border border-paper/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest2 text-paper/75"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Detail panel */}
          <div className="border border-paper/15 bg-coal/85 p-7 sm:p-9" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article key={selected.id} {...detailMotion}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-[11px] tracking-widest2 text-copperlight">
                    {String(selectedIndex + 1).padStart(2, "0")} / {String(timelineEvents.length).padStart(2, "0")}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-widest2 text-paper/50">
                    {selected.region}
                  </p>
                </div>
                <p className="mt-5 text-base leading-relaxed text-paper/85 sm:text-lg">
                  {selected.summary}
                </p>
                <p className="mt-6 border-l-2 border-copper pl-4 font-display text-sm italic leading-relaxed text-paper/60">
                  {selected.note}
                </p>
              </motion.article>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between border-t border-paper/10 pt-5">
              <button
                type="button"
                onClick={() => selectIndex(selectedIndex - 1)}
                className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-paper/75 transition-colors hover:text-paper"
              >
                <span aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5">←</span>
                {content.capstone.ui.previous}
              </button>
              <button
                type="button"
                onClick={() => selectIndex(selectedIndex + 1)}
                className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-copperlight transition-colors hover:text-paper"
              >
                {content.capstone.ui.nextEvent}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scrubber */}
        <div className="mt-20">
          <div className="relative h-20" role="group" aria-label={content.capstone.ui.scrubberGroupLabel}>
            {/* track + fill */}
            <div className="absolute inset-x-0 top-[23px] h-px bg-paper/20" aria-hidden="true" />
            <div
              className="absolute left-0 top-[23px] h-px bg-copper transition-[width] duration-150 ease-out"
              style={{ width: `${scrubPercent}%` }}
              aria-hidden="true"
            />

            {/* decade ticks */}
            {decadeTicks.map((tick) => (
              <span
                key={tick}
                className="absolute top-[19px] h-2.5 w-px bg-paper/30"
                style={{ left: `${yearToPercent(tick)}%` }}
                aria-hidden="true"
              />
            ))}

            {/* milestone markers + alternating year labels */}
            {timelineEvents.map((event, i) => {
              const active = event.id === selected.id;
              const above = i % 2 === 1;
              return (
                <span key={event.id} className="pointer-events-none absolute top-0" style={{ left: `${yearToPercent(event.year)}%` }} aria-hidden="true">
                  <span
                    className={`absolute -translate-x-1/2 rounded-full transition-all duration-300 ${
                      active ? "top-[16px] h-4 w-4 bg-copper ring-4 ring-copper/25" : "top-[19px] h-2.5 w-2.5 bg-paper/45"
                    }`}
                  />
                  <span
                    className={`absolute -translate-x-1/2 whitespace-nowrap font-mono text-[10px] tracking-wider ${
                      above ? "top-0" : "top-12"
                    } ${active ? "text-copperlight" : "text-paper/45"}`}
                  >
                    {event.year}
                  </span>
                </span>
              );
            })}

            <input
              type="range"
              className="timeline-range absolute inset-x-0 top-0 z-10 h-12 w-full"
              min={timelineStart}
              max={timelineEnd}
              step={1}
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              aria-label={content.capstone.ui.scrubberAriaLabel}
              aria-valuetext={fillTemplate(content.capstone.ui.valueTextTemplate, {
                year: formatYear(selected),
                title: selected.title,
              })}
            />
          </div>

          <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest2 text-paper/40" aria-hidden="true">
            <span>{timelineStart}</span>
            <span className="hidden sm:inline">{content.capstone.ui.sliderHint}</span>
            <span>{timelineEnd}</span>
          </div>

          {/* Direct milestone navigation (keyboard/screen-reader friendly) */}
          <ul className="mt-8 flex flex-wrap gap-2" aria-label={content.capstone.ui.milestonesGroupLabel}>
            {timelineEvents.map((event, i) => {
              const active = event.id === selected.id;
              return (
                <li key={event.id}>
                  <button
                    type="button"
                    onClick={() => setYear(event.year)}
                    aria-current={active ? "true" : undefined}
                    className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      active
                        ? "border-copper bg-copper/15 text-copperlight"
                        : "border-paper/20 text-paper/65 hover:border-paper/50 hover:text-paper"
                    }`}
                  >
                    <span className="mr-2 text-paper/50">{event.year}</span>
                    {event.shortTitle}
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-paper/45">{footNote}</p>
        </div>
      </div>
    </div>
  );
}
