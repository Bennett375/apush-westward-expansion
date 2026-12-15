import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { imagery, presentation } from "../../data/presentation";
import { content } from "../../data/content";
import { CONUS_PATH } from "../maps/usGeography";

/**
 * Project opening — React island (the one above-the-fold hydration).
 * Asymmetric editorial composition: title block beside the lithograph plate,
 * a faint national-outline watermark, and an index of the six exhibits.
 * Respects prefers-reduced-motion. All copy/links unchanged.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 60]);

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
      className="relative overflow-hidden bg-paper pb-16 pt-40 text-ink sm:pt-48"
      aria-label={content.hero.sectionAriaLabel}
    >
      {/* National outline watermark — geographic identity behind the title block */}
      <svg
        className="pointer-events-none absolute -right-36 top-32 hidden w-[46rem] text-ink opacity-[0.06] md:block"
        viewBox="0 0 1000 560"
        aria-hidden="true"
        focusable="false"
      >
        <path d={CONUS_PATH} fill="currentColor" />
      </svg>

      <div className="relative mx-auto max-w-shell px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="font-display text-xl italic text-rust"
            >
              {presentation.heroEyebrow}
            </motion.p>

            <h1 className="mt-4 font-display font-semibold leading-[0.98] tracking-tight text-ink">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block text-[clamp(3.4rem,9vw,8rem)]"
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
                  className="block text-[clamp(3.4rem,9vw,8rem)] italic"
                  custom={1}
                  variants={line}
                  initial="hidden"
                  animate="show"
                >
                  {presentation.heroTitleBottom}
                  <span className="text-rust">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65 }}
              className="mt-2 max-w-xl"
            >
              <p className="font-serif text-2xl italic leading-snug text-ink/85">
                {presentation.heroSubtitle}
              </p>
              <p className="mt-4 font-serif text-lg leading-relaxed text-ink/70">
                {presentation.heroDescription}
              </p>
            </motion.div>

            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.05 }}
              className="mt-14 border-t border-aged pt-5 font-sans text-sm text-ink/60"
            >
              {presentation.meta.period} · {presentation.meta.geography} · {presentation.meta.format}
            </motion.p>
          </div>

          <figure className="lg:col-span-6 lg:mt-16">
            <div className="border border-aged bg-cream p-2.5">
              <div className="relative h-80 overflow-hidden sm:h-[27rem]">
                <motion.img
                  src={imagery.hero}
                  alt={imagery.heroAlt}
                  className="absolute inset-x-0 top-[-8%] h-[116%] w-full object-cover"
                  style={reduce ? undefined : { y: bgY }}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
            <figcaption className="mt-3 font-serif text-base italic text-ink/60">
              {presentation.heroCoordinates}
            </figcaption>
          </figure>
        </div>

        {/* Index of the six exhibits */}
        <nav aria-label={content.site.navAria.primary} className="mt-20 border-t border-aged pt-7">
          <ol className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {presentation.navLinks.map((link, i) => (
              <li key={link.href}>
                <a href={link.href} className="group block">
                  <span className="block font-display text-xl text-rust">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block font-sans text-base text-ink/80 transition-colors group-hover:text-rust">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
