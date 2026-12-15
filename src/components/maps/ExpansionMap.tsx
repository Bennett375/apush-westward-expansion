import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  expansionEnd,
  expansionEvents,
  expansionStart,
  formatExpansionYear,
  nearestExpansionEvent,
} from "../../data/expansion";
import { content, fillTemplate } from "../../data/content";
import { CONUS_PATH, MAP_H, MAP_W, TERRITORY_REGIONS, pathFrom, xy } from "./usGeography";

/**
 * Chapter Two interactive: territorial expansion timeline map.
 * All copy (labels, aria strings, events) comes from
 * src/data/content.json (`expansionMap.*`); geometry from usGeography.ts.
 * Drag the year slider (1803–1853) and territories enter the United States
 * cumulatively, each in its own earth tone, with the active acquisition
 * highlighted.
 */
export default function ExpansionMap() {
  const reduce = useReducedMotion();
  const ui = content.expansionMap;
  const [year, setYear] = useState(expansionStart);
  const selected = useMemo(() => nearestExpansionEvent(year), [year]);
  const percent = ((year - expansionStart) / (expansionEnd - expansionStart)) * 100;

  const detailMotion = {
    initial: { opacity: 0, y: reduce ? 0 : 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -8 },
    transition: { duration: reduce ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] as const },
  };

  const regionLabel = (id: string) => ui.regionLabels[id] ?? id;

  return (
    <div>
      {/* Map */}
      <div className="py-2">
        <svg
          viewBox={`0 0 ${MAP_W} ${MAP_H}`}
          className="h-auto w-full"
          role="img"
          aria-label={fillTemplate(ui.mapAriaTemplate, {
            year: formatExpansionYear(selected),
            title: selected.title,
          })}
        >
          <defs>
            <clipPath id="conus-clip">
              <path d={CONUS_PATH} />
            </clipPath>
          </defs>

          {/* cartographic grid */}
          {Array.from({ length: 9 }, (_, i) => (i + 1) * 100).map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2={MAP_H} stroke="rgba(41,41,35,0.07)" />
          ))}
          {Array.from({ length: 5 }, (_, i) => (i + 1) * 90).map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2={MAP_W} y2={y} stroke="rgba(41,41,35,0.07)" />
          ))}

          {/* neighboring-context labels (faint, always present) */}
          <text x={xy([-108, 27.2])[0]} y={xy([-108, 27.2])[1]} textAnchor="middle" fill="rgba(41,41,35,0.45)" fontSize="17" letterSpacing="5" fontFamily="Playfair Display, Georgia, serif">{ui.contextLabels.mexico}</text>
          <text x={xy([-104, 50.6])[0]} y={xy([-104, 50.6])[1]} textAnchor="middle" fill="rgba(41,41,35,0.45)" fontSize="15" letterSpacing="5" fontFamily="Playfair Display, Georgia, serif">{ui.contextLabels.britishNorthAmerica}</text>

          {/* national outline */}
          <path d={CONUS_PATH} fill="#E7DCC2" stroke="rgba(41,41,35,0.55)" strokeWidth="1.5" />

          {/* acquisition regions, clipped to the outline */}
          <g clipPath="url(#conus-clip)">
            {TERRITORY_REGIONS.map((region) => {
              const active = region.fromYear <= year;
              const highlighted = selected.regionId === region.id;
              return (
                <path
                  key={region.id}
                  d={pathFrom(region.points, true)}
                  fill={region.fill}
                  opacity={active ? (highlighted ? 0.95 : 0.62) : 0}
                  stroke={highlighted ? "#292923" : "rgba(41,41,35,0.3)"}
                  strokeWidth={highlighted ? 2 : 1}
                  style={{ transition: "opacity 700ms ease" }}
                />
              );
            })}
          </g>

          {/* region labels */}
          {TERRITORY_REGIONS.filter((r) => r.id !== "gadsden" && r.fromYear <= year).map((region) => (
            <text
              key={region.id}
              x={xy(region.labelAt)[0]}
              y={xy(region.labelAt)[1]}
              textAnchor="middle"
              fill="#292923"
              fontSize="15"
              letterSpacing="2.5"
              fontFamily="Playfair Display, Georgia, serif"
              opacity={selected.regionId === region.id ? 1 : 0.72}
              style={{ paintOrder: "stroke", stroke: "rgba(242,235,221,0.85)", strokeWidth: 3.5 }}
            >
              {regionLabel(region.id).toUpperCase()}
            </text>
          ))}

          {/* Gadsden callout (region is a thin strip; label sits below the border) */}
          {year >= 1853 && (
            <g>
              <line
                x1={xy([-110.5, 32.2])[0]} y1={xy([-110.5, 32.2])[1]}
                x2={xy([-110.5, 29.6])[0]} y2={xy([-110.5, 29.6])[1]}
                stroke="#A34732" strokeWidth="1.5" strokeDasharray="3 3"
              />
              <circle cx={xy([-110.5, 32.2])[0]} cy={xy([-110.5, 32.2])[1]} r="3.5" fill="#A34732" />
              <text
                x={xy([-110.5, 28.8])[0]} y={xy([-110.5, 28.8])[1]}
                textAnchor="middle" fill="#A34732" fontSize="15" letterSpacing="2.5"
                fontFamily="Playfair Display, Georgia, serif"
              >
                {ui.regionLabels.gadsden}
              </text>
            </g>
          )}

          {/* neatline frames */}
          <rect x="8" y="8" width={MAP_W - 16} height={MAP_H - 16} fill="none" stroke="rgba(41,41,35,0.45)" strokeWidth="1.5" />
          <rect x="15" y="15" width={MAP_W - 30} height={MAP_H - 30} fill="none" stroke="rgba(41,41,35,0.2)" />

          {/* longitude / latitude edge ticks */}
          {[-120, -105, -90, -75].map((lon) => (
            <text key={lon} x={xy([lon, 24])[0]} y={MAP_H - 20} textAnchor="middle" fill="rgba(41,41,35,0.45)" fontSize="13" fontFamily="Playfair Display, Georgia, serif">
              {Math.abs(lon)}°W
            </text>
          ))}
          {[50, 40, 30].map((lat) => (
            <text key={lat} x={22} y={xy([-124, lat])[1] + 4} fill="rgba(41,41,35,0.45)" fontSize="13" fontFamily="Playfair Display, Georgia, serif">
              {lat}°N
            </text>
          ))}

          {/* cartouche */}
          <g>
            <rect x="26" y="26" width="320" height="68" fill="rgba(242,235,221,0.92)" stroke="rgba(41,41,35,0.45)" />
            <text x="46" y="60" fill="#292923" fontSize="28" fontFamily="Playfair Display, Georgia, serif">{ui.cartoucheTitle}</text>
            <text x="47" y="82" fill="rgba(41,41,35,0.65)" fontSize="16" fontStyle="italic" fontFamily="Playfair Display, Georgia, serif">{ui.cartoucheSubtitle}</text>
          </g>

          {/* north arrow */}
          <g transform={`translate(${MAP_W - 46} 34)`} stroke="rgba(41,41,35,0.55)" fill="none">
            <path d="M0 18 L0 -6 M-5 2 L0 -8 L5 2" strokeWidth="1.5" />
            <text y="-14" textAnchor="middle" fill="rgba(41,41,35,0.55)" stroke="none" fontSize="13" fontFamily="Playfair Display, Georgia, serif">{ui.contextLabels.north}</text>
          </g>
        </svg>
      </div>

      {/* Detail + controls */}
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article key={selected.id} {...detailMotion}>
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <p className="font-display text-5xl font-light leading-none text-ink sm:text-6xl">
                  {formatExpansionYear(selected)}
                </p>
                <h3 className="font-display text-2xl font-light italic text-rust sm:text-3xl">
                  {selected.title}
                </h3>
              </div>
              <p className="mt-4 font-serif text-lg leading-relaxed text-ink/85">{selected.description}</p>
              <p className="mt-5 border-l-2 border-copper pl-4 font-serif text-base italic leading-relaxed text-ink/65">
                {selected.significance}
              </p>
            </motion.article>
          </AnimatePresence>
        </div>

        <div>
          <div className="relative h-12" role="group" aria-label={ui.sliderGroupLabel}>
            <div className="absolute inset-x-0 top-[23px] h-px bg-ink/20" aria-hidden="true" />
            <div
              className="absolute left-0 top-[23px] h-px bg-copper transition-[width] duration-150"
              style={{ width: `${percent}%` }}
              aria-hidden="true"
            />
            {expansionEvents.map((event) => (
              <span
                key={event.id}
                className={`absolute top-[19px] h-2.5 w-2.5 -translate-x-1/2 rounded-full ${
                  event.id === selected.id ? "bg-copper ring-4 ring-copper/25" : "bg-ink/40"
                }`}
                style={{ left: `${((event.year - expansionStart) / (expansionEnd - expansionStart)) * 100}%` }}
                aria-hidden="true"
              />
            ))}
            <input
              type="range"
              className="timeline-range absolute inset-x-0 top-0 z-10 h-12 w-full"
              min={expansionStart}
              max={expansionEnd}
              step={1}
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              aria-label={ui.sliderAriaLabel}
              aria-valuetext={fillTemplate(ui.valueTextTemplate, {
                year: formatExpansionYear(selected),
                title: selected.title,
              })}
            />
          </div>
          <div className="flex justify-between font-sans text-sm text-ink/50" aria-hidden="true">
            <span>{expansionStart}</span>
            <span>{expansionEnd}</span>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={ui.milestonesGroupLabel}>
            {expansionEvents.map((event) => {
              const active = event.id === selected.id;
              return (
                <li key={event.id}>
                  <button
                    type="button"
                    onClick={() => setYear(event.year)}
                    aria-current={active ? "true" : undefined}
                    className={`px-1 py-1.5 font-sans text-base transition-colors ${
                      active
                        ? "text-copperlight underline decoration-copper decoration-2 underline-offset-8"
                        : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    {event.shortTitle}
                  </button>
                </li>
              );
            })}
          </ul>

        </div>
      </div>

      <ul
        className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2.5 border-t border-ink/15 pt-5 text-ink/60"
        aria-label={ui.legendGroupLabel}
      >
        {TERRITORY_REGIONS.filter((r) => r.id !== "original").map((region) => (
          <li key={region.id} className="flex items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 border border-ink/30" style={{ backgroundColor: region.fill }} aria-hidden="true" />
            <span className={`font-sans text-base ${region.fromYear <= year ? "text-ink/85" : "text-ink/40"}`}>
              {regionLabel(region.id)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
