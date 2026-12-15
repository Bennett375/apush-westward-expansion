import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  children: ReactNode;
  /** "dark" = on charcoal background (paper text) · "light" = on paper background (ink text) */
  tone?: "dark" | "light";
  className?: string;
  /** Heading level for document outline correctness when nested in a section. */
  headingLevel?: 2 | 3;
}

/**
 * Editorial section heading with a restrained Motion reveal on scroll.
 * Hydrated as a tiny island (client:load); body copy stays static.
 */
export default function SectionHeading({
  eyebrow,
  children,
  tone = "dark",
  className = "",
  headingLevel = 2,
}: SectionHeadingProps) {
  const reduce = useReducedMotion();
  const isLight = tone === "light";
  const Tag = headingLevel === 3 ? "h3" : "h2";

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <p
        className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest2 ${
          isLight ? "text-rust" : "text-copperlight"
        }`}
      >
        <span className={`h-px w-10 ${isLight ? "bg-rust/60" : "bg-copper/70"}`} aria-hidden />
        {eyebrow}
      </p>
      <Tag
        className={`mt-5 font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-light leading-[1.04] tracking-tight text-balance ${
          isLight ? "text-ink" : "text-paper"
        }`}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
