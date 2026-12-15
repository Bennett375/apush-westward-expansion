import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { slaveryEvents, slaveryUi } from "../../data/slavery";

/**
 * Chapter Five interactive: political timeline of the slavery-expansion
 * conflict. Copy comes from src/data/content.json (`slavery.*`).
 * Each selectable compromise moves a qualitative sectional "balance" meter
 * and updates a schematic diagram of the Louisiana Purchase split by the
 * 36°30′ Missouri Compromise line — struck through once Kansas–Nebraska
 * repeals it in 1854. The meter is intentionally qualitative; no invented
 * state counts.
 */
export default function PoliticalTimeline() {
  const reduce = useReducedMotion();
  const ui = slaveryUi;
  const [activeId, setActiveId] = useState(slaveryEvents[0].id);
  const active = slaveryEvents.find((e) => e.id === activeId) ?? slaveryEvents[0];
  const balanceIndex = { preserved: 0, strained: 1, broken: 2 }[active.balance];

  const detailMotion = {
    initial: { opacity: 0, x: reduce ? 0 : 16 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: reduce ? 0 : -12 },
    transition: { duration: reduce ? 0.01 : 0.38, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Chronological selector */}
      <ol className="relative flex flex-col border-l border-paper/20 pl-0" aria-label={ui.stepsGroupLabel}>
        {slaveryEvents.map((event) => {
          const isActive = event.id === activeId;
          return (
            <li key={event.id} className="relative">
              <span
                className={`absolute -left-[5px] top-7 h-2.5 w-2.5 rounded-full transition-colors ${
                  isActive ? "bg-copper ring-4 ring-copper/25" : "bg-paper/40"
                }`}
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setActiveId(event.id)}
                aria-current={isActive ? "step" : undefined}
                className={`w-full py-4 pl-8 text-left transition-colors ${
                  isActive ? "text-paper" : "text-paper/55 hover:text-paper"
                }`}
              >
                <span className={`block font-display text-2xl font-light ${isActive ? "text-copperlight" : ""}`}>
                  {event.year}
                </span>
                <span className={`mt-1 block font-display text-lg leading-snug ${isActive ? "italic" : ""}`}>
                  {event.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Detail panel */}
      <div className="min-w-0">
        <div className="border border-paper/15 bg-coal/85 p-6 sm:p-8">
          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article key={active.id} {...detailMotion}>
                <h3 className="font-display text-3xl font-light leading-tight text-paper">
                  {active.year} <span className="italic text-sand">— {active.title}</span>
                </h3>
                <p className="mt-4 leading-relaxed text-paper/80">{active.body}</p>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Balance meter */}
          <div className="mt-7 border-t border-paper/10 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-widest2 text-paper/45">
              {ui.balanceHeading}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden="true">
              {ui.balanceSegments.map((label, i) => (
                <span
                  key={label}
                  className={`h-2 transition-colors duration-500 ${
                    i <= balanceIndex
                      ? i === 0
                        ? "bg-sage"
                        : i === 1
                          ? "bg-copper"
                          : "bg-rust"
                      : "bg-paper/15"
                  }`}
                />
              ))}
            </div>
            <p className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-copperlight">
              {active.balanceLabel}
            </p>
          </div>
        </div>

        {/* Schematic: Louisiana Purchase & the 36°30′ line */}
        <div className="mt-6 border border-paper/15 bg-coal/60 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-paper/45">
            {ui.diagramTitle}
          </p>
          <svg viewBox="0 0 520 250" className="mt-4 h-auto w-full" role="img"
            aria-label={active.missouriLineInForce ? ui.ariaInForce : ui.ariaRepealed}>
            {/* territory frame: Mississippi edge right (wavy), Rockies left (jagged) */}
            <path
              d="M120 24 L400 24 C392 84 408 150 396 226 L120 226 L104 170 L126 132 L100 96 L120 58 Z"
              fill="rgba(192,127,69,0.14)"
              stroke="rgba(239,231,211,0.55)"
              strokeWidth="1.5"
            />
            {/* 36°30′ line */}
            <line
              x1="112" y1="172" x2="402" y2="172"
              stroke={active.missouriLineInForce ? "#DEA964" : "rgba(168,89,54,0.35)"}
              strokeWidth={active.missouriLineInForce ? 3 : 3}
              strokeDasharray={active.missouriLineInForce ? undefined : "7 6"}
              style={{ transition: "stroke 500ms ease" }}
            />
            {!active.missouriLineInForce && (
              <text x="400" y="158" textAnchor="end" fill="#C46A4A" fontSize="15" letterSpacing="2" fontFamily="IBM Plex Mono, monospace">
                {ui.repealedLabel}
              </text>
            )}
            <text x="262" y="150" textAnchor="middle" fill="rgba(239,231,211,0.75)" fontSize="14" letterSpacing="2" fontFamily="IBM Plex Mono, monospace">
              {ui.northLabel}
            </text>
            <text x="262" y="206" textAnchor="middle" fill="rgba(239,231,211,0.6)" fontSize="14" letterSpacing="2" fontFamily="IBM Plex Mono, monospace">
              {ui.southLabel}
            </text>
            <text x="412" y="128" fill="rgba(239,231,211,0.5)" fontSize="12" letterSpacing="2" fontFamily="IBM Plex Mono, monospace" transform="rotate(90 412 128)">
              {ui.mississippiLabel}
            </text>
            <text x="262" y="14" textAnchor="middle" fill="rgba(239,231,211,0.45)" fontSize="12" letterSpacing="2" fontFamily="IBM Plex Mono, monospace">
              {ui.territoryLabel}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
