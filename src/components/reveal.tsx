"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Masked line-by-line headline reveal. The observer sits on the unclipped wrapper so it always fires. */
export function LineReveal({
  lines,
  className = "",
  delay = 0,
  inView = true,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  inView?: boolean;
}) {
  return (
    <motion.span
      className={`block ${className}`}
      initial="hidden"
      {...(inView ? { whileInView: "show", viewport: { once: true, margin: "-60px" } } : { animate: "show" })}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 1.1, ease: EASE, delay: delay + i * 0.12 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function SectionHeading({
  eyebrow,
  lines,
  className = "",
}: {
  eyebrow: string;
  lines: ReactNode[];
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal y={16}>
        <p className="eyebrow mb-6">{eyebrow}</p>
      </Reveal>
      <h2 className="font-serif text-[clamp(2.6rem,6.4vw,5.6rem)] font-light leading-[1.02] tracking-[-0.01em] text-ivory">
        <LineReveal lines={lines} />
      </h2>
    </div>
  );
}
