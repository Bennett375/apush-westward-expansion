import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { migrationRoutes } from "../../data/migrations";
import { content, fillTemplate } from "../../data/content";
import { CONUS_PATH, MAP_H, MAP_W, pathFrom, xy } from "./usGeography";

/**
 * Chapter Three interactive: migration routes.
 * Copy comes from src/data/content.json (`migrations.*`); trail geometry
 * from data/migrations.ts. Selecting a trail animates its corridor westward
 * (Motion pathLength) over a generalized national outline.
 */
export default function MigrationRoutes() {
  const reduce = useReducedMotion();
  const ui = content.migrations;
  const [selectedId, setSelectedId] = useState(migrationRoutes[0].id);
  const selected = migrationRoutes.find((r) => r.id === selectedId) ?? migrationRoutes[0];

  const detailMotion = {
    initial: { opacity: 0, y: reduce ? 0 : 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -8 },
    transition: { duration: reduce ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={ui.groupLabel}>
        {migrationRoutes.map((route) => {
          const active = route.id === selectedId;
          return (
            <button
              key={route.id}
              type="button"
              onClick={() => setSelectedId(route.id)}
              aria-pressed={active}
              className={`px-3 py-2 font-sans text-base transition-colors ${
                active
                  ? "text-rust underline decoration-rust/70 decoration-2 underline-offset-8"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              {route.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="border border-aged bg-paper p-3 sm:p-5">
          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="h-auto w-full"
            role="img"
            aria-label={fillTemplate(ui.mapAriaTemplate, {
              name: selected.name,
              from: selected.fromLabel,
              to: selected.toLabel,
            })}
          >
            <path d={CONUS_PATH} fill="#E9DFC6" stroke="rgba(19,17,16,0.5)" strokeWidth="1.5" />

            <rect x="8" y="8" width={MAP_W - 16} height={MAP_H - 16} fill="none" stroke="rgba(19,17,16,0.45)" strokeWidth="1.5" />
            <rect x="15" y="15" width={MAP_W - 30} height={MAP_H - 30} fill="none" stroke="rgba(19,17,16,0.2)" />

            {/* unselected routes, faint dashed */}
            {migrationRoutes
              .filter((r) => r.id !== selectedId)
              .map((route) => (
                <path
                  key={route.id}
                  d={pathFrom(route.points, false)}
                  fill="none"
                  stroke="rgba(19,17,16,0.3)"
                  strokeWidth="2.5"
                  strokeDasharray="2 7"
                  strokeLinecap="round"
                />
              ))}

            {/* selected route, drawn westward */}
            <motion.path
              key={selected.id}
              d={pathFrom(selected.points, false)}
              fill="none"
              stroke="#A85936"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduce ? 0 : 1.5, ease: "easeInOut" }}
            />

            {/* trailhead + destination markers */}
            {(() => {
              const [sx, sy] = xy(selected.points[0]);
              const [ex, ey] = xy(selected.points[selected.points.length - 1]);
              const labelAnchor = ex > MAP_W * 0.75 ? "end" : "start";
              const labelDx = labelAnchor === "end" ? -14 : 14;
              return (
                <g>
                  <circle cx={sx} cy={sy} r="6" fill="#EFE7D3" stroke="#131110" strokeWidth="2" />
                  <text x={sx - 12} y={sy - 14} textAnchor="end" fill="#131110" fontSize="14" letterSpacing="1.5" fontFamily="Playfair Display, Georgia, serif">
                    {ui.trailheadLabel}
                  </text>
                  <circle cx={ex} cy={ey} r="7" fill="#A85936" stroke="#EFE7D3" strokeWidth="2.5" />
                  <text
                    x={ex + labelDx}
                    y={ey - 16}
                    textAnchor={labelAnchor}
                    fill="#A85936"
                    fontSize="15"
                    letterSpacing="2"
                    fontFamily="Playfair Display, Georgia, serif"
                    style={{ paintOrder: "stroke", stroke: "rgba(246,240,225,0.9)", strokeWidth: 4 }}
                  >
                    {selected.toLabel.toUpperCase()}
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>

        <div aria-live="polite" className="min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article key={selected.id} {...detailMotion}>
              <p className="font-display text-lg italic text-rust">
                {selected.fromLabel} → {selected.toLabel}
              </p>
              <h3 className="mt-3 font-display text-3xl font-light leading-tight text-ink sm:text-4xl">
                {selected.name}
              </h3>
              <dl className="mt-7 space-y-5">
                <div className="border-t border-ink/15 pt-4">
                  <dt className="font-sans text-sm font-medium text-ink/55">{ui.panelLabels.who}</dt>
                  <dd className="mt-1.5 font-serif text-lg leading-relaxed text-ink/85">{selected.who}</dd>
                </div>
                <div className="border-t border-ink/15 pt-4">
                  <dt className="font-sans text-sm font-medium text-ink/55">{ui.panelLabels.why}</dt>
                  <dd className="mt-1.5 font-serif text-lg leading-relaxed text-ink/85">{selected.why}</dd>
                </div>
                <div className="border-l-2 border-rust pl-4">
                  <dt className="font-sans text-sm font-medium text-rust">{ui.panelLabels.transformed}</dt>
                  <dd className="mt-1.5 font-serif text-lg italic leading-relaxed text-ink/75">
                    {selected.transformation}
                  </dd>
                </div>
              </dl>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
