import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  HOMELANDS_POLYGON,
  REMOVAL_ROUTE,
  displacementSteps,
} from "../../data/displacement";
import { content } from "../../data/content";
import { CONUS_PATH, MAP_H, MAP_W, MISSISSIPPI, pathFrom, xy } from "./usGeography";

/**
 * Chapter Four interactive: Indigenous homelands and forced removal.
 * Copy comes from src/data/content.json (`displacement.*`); geometry from
 * data/displacement.ts.
 */
export default function DisplacementExhibit() {
  const reduce = useReducedMotion();
  const ui = content.displacement;
  const labels = ui.labels;
  const [stepId, setStepId] = useState(displacementSteps[0].id);
  const step = displacementSteps.find((s) => s.id === stepId) ?? displacementSteps[0];

  const homelandsOpacity =
    step.emphasis === "homelands" ? 0.38 : step.emphasis === "route" ? 0.14 : 0.22;
  const routeOpacity = step.emphasis === "route" || step.emphasis === "consequences" ? 1 : 0.18;

  const detailMotion = {
    initial: { opacity: 0, y: reduce ? 0 : 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -8 },
    transition: { duration: reduce ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.5fr]">
        {/* Step selector */}
        <ol className="flex flex-col" aria-label={ui.stepsGroupLabel}>
          {displacementSteps.map((s) => {
            const active = s.id === stepId;
            return (
              <li key={s.id} className="border-t border-ink/15 last:border-b">
                <button
                  type="button"
                  onClick={() => setStepId(s.id)}
                  aria-current={active ? "step" : undefined}
                  className={`flex w-full items-baseline gap-4 py-4 text-left transition-colors ${
                    active ? "text-ink" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  <span className={`font-mono text-[11px] tracking-widest2 ${active ? "text-rust" : "text-ink/40"}`}>
                    {s.index}
                  </span>
                  <span className={`font-display text-lg leading-snug sm:text-xl ${active ? "italic" : ""}`}>
                    {s.title}
                  </span>
                  {active && <span className="ml-auto hidden h-px flex-1 bg-rust/60 sm:block" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ol>

        {/* Map */}
        <div className="border border-ink/25 bg-cream p-3 sm:p-5">
          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="h-auto w-full"
            role="img"
            aria-label={ui.mapAria}
          >
            <path d={CONUS_PATH} fill="#EDE3CB" stroke="rgba(19,17,16,0.55)" strokeWidth="1.5" />

            <rect x="8" y="8" width={MAP_W - 16} height={MAP_H - 16} fill="none" stroke="rgba(19,17,16,0.45)" strokeWidth="1.5" />
            <rect x="15" y="15" width={MAP_W - 30} height={MAP_H - 30} fill="none" stroke="rgba(19,17,16,0.2)" />

            {/* Mississippi orientation line */}
            <path
              d={pathFrom(MISSISSIPPI, false)}
              fill="none"
              stroke="rgba(19,17,16,0.35)"
              strokeWidth="1.5"
              strokeDasharray="1 6"
              strokeLinecap="round"
            />
            <text
              x={xy([-91.5, 40.5])[0] + 16}
              y={xy([-91.5, 40.5])[1]}
              fill="rgba(19,17,16,0.5)"
              fontSize="13"
              letterSpacing="2"
              fontFamily="Playfair Display, Georgia, serif"
            >
              {labels.mississippi}
            </text>

            {/* Generalized homelands shading (explicitly NOT boundaries) */}
            <path
              d={pathFrom(HOMELANDS_POLYGON, true)}
              fill="#A85936"
              fillOpacity={homelandsOpacity}
              stroke="#A85936"
              strokeWidth="1.5"
              strokeDasharray="6 5"
              style={{ transition: "fill-opacity 600ms ease" }}
            />
            <text
              x={xy([-84, 34.1])[0]}
              y={xy([-84, 34.1])[1]}
              textAnchor="middle"
              fill="#7A3B22"
              fontSize="14"
              letterSpacing="1.5"
              fontFamily="Playfair Display, Georgia, serif"
              opacity={step.emphasis === "route" ? 0.55 : 0.95}
            >
              {labels.homelands}
            </text>
            {/* Removal route */}
            <g opacity={routeOpacity} style={{ transition: "opacity 500ms ease" }}>
              <motion.path
                key={step.id}
                d={pathFrom(REMOVAL_ROUTE, false)}
                fill="none"
                stroke="#7A3B22"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduce || step.emphasis !== "route" ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduce ? 0 : 1.6, ease: "easeInOut" }}
              />
              {(() => {
                const [sx, sy] = xy(REMOVAL_ROUTE[0]);
                const [ex, ey] = xy(REMOVAL_ROUTE[REMOVAL_ROUTE.length - 1]);
                return (
                  <g>
                    <circle cx={sx} cy={sy} r="6" fill="#131110" stroke="#EFE7D3" strokeWidth="2" />
                    <circle cx={ex} cy={ey} r="7" fill="#7A3B22" stroke="#EFE7D3" strokeWidth="2.5" />
                    <text x={ex} y={ey + 34} textAnchor="middle" fill="#7A3B22" fontSize="14" letterSpacing="2" fontFamily="Playfair Display, Georgia, serif">
                      {labels.indianTerritory}
                    </text>
                    <text x={ex} y={ey + 54} textAnchor="middle" fill="rgba(19,17,16,0.6)" fontSize="12" letterSpacing="1.5" fontFamily="Playfair Display, Georgia, serif">
                      {labels.oklahomaNote}
                    </text>
                  </g>
                );
              })()}
            </g>

            {/* policy callout while act/sovereignty steps are active */}
            {(step.emphasis === "policy") && (
              <g>
                <circle cx={xy([-84.5, 35.2])[0]} cy={xy([-84.5, 35.2])[1]} r="10" fill="none" stroke="#131110" strokeWidth="1.5" strokeDasharray="3 3" />
                <text
                  x={xy([-84.5, 30.8])[0]} y={xy([-84.5, 30.8])[1]}
                  textAnchor="middle" fill="#131110" fontSize="13" letterSpacing="2"
                  fontFamily="Playfair Display, Georgia, serif"
                >
                  {labels.removalAuthorized}
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Step detail */}
      <div className="mt-8 border border-ink/20 bg-paper p-6 sm:p-8" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article key={step.id} {...detailMotion}>
            <p className="font-display text-lg italic text-rust">
              {ui.stepPrefix} {step.index} — {step.title}
            </p>
            <p className="mt-3 max-w-3xl font-serif text-lg leading-relaxed text-ink/85">{step.body}</p>
          </motion.article>
        </AnimatePresence>
      </div>

    </div>
  );
}
