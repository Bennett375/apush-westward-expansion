import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { imagery, presentation } from "../../data/presentation";
import { content } from "../../data/content";

/**
 * Cinematic hero — React island (the one above-the-fold hydration).
 * Parallax background + staggered title reveal via Motion.
 * Respects prefers-reduced-motion: parallax and page-load motion are skipped.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const line = {
    hidden: { y: reduce ? "0%" : "115%" },
    show: (i: number) => ({
      y: "0%",
      transition: { duration: 1.1, delay: 0.15 + i * 0.16, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh flex-col overflow-hidden bg-ink"
      aria-label={content.hero.sectionAriaLabel}
    >
      {/* Background landscape with gentle parallax */}
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y: bgY }}
        aria-hidden="true"
      >
        <img
          src={imagery.hero}
          alt=""
          className="h-[115%] w-full scale-105 object-cover"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/25 to-ink"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent"
        aria-hidden="true"
      />
      {/* Topographic contour overlay (inline SVG — React island cannot render .astro) */}
      <svg
        className="pointer-events-none absolute -right-24 top-24 w-[42rem] text-paper opacity-50"
        viewBox="0 0 600 400"
        fill="none"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="currentColor" strokeWidth="1">
          <path d="M-20 320 C120 240 220 360 340 280 C450 208 540 260 630 180" opacity="0.5" />
          <path d="M-20 280 C120 200 230 320 350 238 C460 164 545 220 630 138" opacity="0.42" />
          <path d="M-20 240 C130 158 240 282 360 196 C470 120 550 178 630 96" opacity="0.35" />
          <path d="M-20 200 C140 116 250 242 370 154 C480 78 555 134 630 54" opacity="0.28" />
          <path d="M-20 160 C150 74 260 200 380 112 C490 36 560 90 630 14" opacity="0.2" />
        </g>
      </svg>
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />

      {/* Vertical coordinates — cartographic garnish */}
      <p
        className="absolute right-8 top-1/2 hidden origin-center rotate-90 font-mono text-[10px] uppercase tracking-widest2 text-paper/45 lg:block"
        aria-hidden="true"
      >
        {presentation.heroCoordinates}
      </p>

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-shell flex-1 flex-col justify-end px-5 pb-10 pt-36 sm:px-8 lg:px-12"
        style={reduce ? undefined : { opacity: contentOpacity }}
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="mb-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest2 text-copperlight"
        >
          <span className="h-px w-10 bg-copper" aria-hidden="true" />
          {presentation.heroEyebrow}
        </motion.p>

        <h1 className="font-display font-light leading-[0.93] tracking-tight text-paper">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block text-[clamp(3.6rem,11vw,9.75rem)]"
              custom={0}
              variants={line}
              initial="hidden"
              animate="show"
            >
              {presentation.heroTitleTop}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-3">
            <motion.span
              className="block text-[clamp(3.6rem,11vw,9.75rem)] italic text-sand"
              custom={1}
              variants={line}
              initial="hidden"
              animate="show"
            >
              {presentation.heroTitleBottom}
              <span className="text-copper">.</span>
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-6 max-w-2xl"
        >
          <p className="font-display text-xl italic leading-snug text-paper/90 sm:text-2xl">
            {presentation.heroSubtitle}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/65 sm:text-base">
            {presentation.heroDescription}
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mt-9 flex flex-wrap items-center gap-6"
        >
          <a
            href={presentation.primaryCta.href}
            className="bg-copper px-7 py-3.5 font-mono text-[11px] uppercase tracking-widest2 text-ink transition-colors hover:bg-copperlight"
          >
            {presentation.primaryCta.label}
          </a>
          <a
            href={presentation.secondaryCta.href}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-paper/80 transition-colors hover:text-paper"
          >
            {presentation.secondaryCta.label}
            <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
        </motion.div>

        {/* Scroll cue */}
        <div
          className="pointer-events-none absolute bottom-40 right-8 hidden flex-col items-center gap-3 md:flex lg:right-12"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest2 text-paper/50 [writing-mode:vertical-rl]">
            {content.hero.scrollLabel}
          </span>
          <span className="scroll-cue-line block h-12 w-px bg-paper/60" />
        </div>

        {/* Metadata bar */}
        <motion.dl
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.05 }}
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-paper/20 pt-5 md:grid-cols-4"
        >
          {content.hero.metaBarLabels.map((term, i) => {
            const value = [
              presentation.meta.period,
              presentation.meta.geography,
              presentation.meta.format,
              presentation.meta.status,
            ][i];
            return (
            <div key={term}>
              <dt className="font-mono text-[9px] uppercase tracking-widest2 text-paper/45">
                {term}
              </dt>
              <dd className="mt-1 text-sm text-paper/85">{value}</dd>
            </div>
            );
          })}
        </motion.dl>
      </motion.div>
    </section>
  );
}
