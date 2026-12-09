"use client";

import { motion } from "framer-motion";
import { EASE, SectionHeading } from "./reveal";

const STEPS = [
  { no: "01", title: "Discover", text: "Understanding the brand, audience and vision." },
  { no: "02", title: "Explore", text: "Research, concepts and creative direction." },
  { no: "03", title: "Create", text: "Design development, refinement and execution." },
  { no: "04", title: "Deliver", text: "Final assets, guidelines and ready-to-use designs." },
];

export default function Process() {
  return (
    <section id="process" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="The Process" lines={["From idea", <em key="i" className="font-normal italic text-gold">to impact.</em>]} />

        <div className="relative mt-20 md:mt-28">
          {/* line: horizontal on desktop, vertical on mobile */}
          <motion.div
            aria-hidden
            className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-px origin-top bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-0 md:right-0 md:top-[11px] md:h-px md:w-full md:origin-left md:bg-gradient-to-r"
            initial={{ scaleY: 0, scaleX: 1 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: EASE }}
          />
          <ol className="grid gap-14 md:grid-cols-4 md:gap-8">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.no}
                className="relative pl-12 md:pl-0 md:pt-16"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.18 }}
              >
                <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-gold bg-obsidian md:top-0">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                </span>
                <p className="font-serif text-7xl font-light italic leading-none text-gold/25 md:text-8xl">{s.no}</p>
                <h3 className="mt-4 font-serif text-4xl font-light text-ivory">{s.title}</h3>
                <p className="mt-3 max-w-[17rem] text-sm leading-relaxed text-stone">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
