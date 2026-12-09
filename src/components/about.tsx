"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Reveal } from "./reveal";

const STATEMENT =
  "We believe great design is more than how something looks. It is how it makes people feel, connect and remember.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const wm = useScroll({ target: ref, offset: ["start end", "end start"] });
  const wmY = useTransform(wm.scrollYProgress, [0, 1], [80, -120]);
  const words = STATEMENT.split(" ");

  return (
    <section id="about" className="relative overflow-hidden px-6 py-32 md:px-12 md:py-48">
      <div className="hairline absolute inset-x-0 top-0" />
      <motion.span
        aria-hidden
        style={{ y: wmY, WebkitTextStroke: "1px rgba(197,167,123,0.16)" }}
        className="pointer-events-none absolute -right-10 top-10 select-none font-serif text-[34rem] font-light leading-none text-transparent md:text-[48rem]"
      >
        Y
      </motion.span>

      <div ref={ref} className="relative mx-auto max-w-[1500px]">
        <Reveal y={16}>
          <p className="eyebrow mb-10">03 — The YORA Philosophy</p>
        </Reveal>

        <p className="max-w-[1200px] font-serif text-[clamp(2.2rem,5.4vw,5rem)] font-light leading-[1.12] tracking-[-0.01em] text-ivory">
          {words.map((w, i) => {
            const start = i / words.length;
            return <Word key={i} word={w} progress={scrollYProgress} range={[start * 0.85, start * 0.85 + 0.15]} />;
          })}
        </p>

        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:col-start-7" delay={0.1}>
            <p className="text-[1.05rem] leading-[1.85] text-stone">
              YORA is an independent creative studio founded by Bhavya Reddy. We transform ideas into meaningful visual
              identities and extraordinary digital experiences.
            </p>
            <div className="mt-10 flex items-center gap-5">
              <span className="h-px w-16 bg-gold/60" />
              <div>
                <p className="font-serif text-2xl italic text-ivory">Bhavya Reddy</p>
                <p className="mt-1 text-[0.62rem] uppercase tracking-[0.3em] text-gold">Founder &amp; Creative Director</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
