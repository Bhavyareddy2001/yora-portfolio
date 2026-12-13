
"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Reveal } from "./reveal";

const STATEMENT =
  "Thoughtful design begins with understanding people. Meaningful digital experiences are built with intention.";

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="mr-[0.26em] inline-block"
    >
      {word}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });

  const wm = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const wmY = useTransform(wm.scrollYProgress, [0, 1], [80, -120]);

  const words = STATEMENT.split(" ");

  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
      <div className="hairline absolute inset-x-0 top-0" />

      {/* Background Y */}
      <motion.span
        aria-hidden
        style={{
          y: wmY,
          WebkitTextStroke: "1px rgba(197,167,123,0.12)",
        }}
        className="pointer-events-none absolute -right-10 top-10 select-none font-serif text-[34rem] font-light leading-none text-transparent md:text-[48rem]"
      >
        Y
      </motion.span>

      <div ref={ref} className="relative mx-auto max-w-[1300px]">

        {/* Section label */}
        <Reveal y={16}>
          <p className="eyebrow mb-14">
            03 — The Person Behind YORA
          </p>
        </Reveal>
        {/* <p className="text-[0.65rem] uppercase tracking-[0.3em] text-gold">
          The Person Behind YORA
        </p> */}

        {/* <h2 className="mt-5 font-serif text-4xl font-light text-ivory md:text-5xl">
          Bhavya Reddy
        </h2> */}
<Reveal className="md:col-span-7 md:col-start-6" delay={0.15}>
            <p className="text-[1rem] leading-[1.9] text-stone md:text-[1.05rem]">
              I'm Bhavya Reddy, the creative mind behind YORA.
              With nearly 4 years of full-stack development experience,
              I bring together thoughtful design and technical expertise
              to create digital experiences that look beautiful and
              work seamlessly.
            </p>

            <p className="mt-6 text-[1rem] leading-[1.9] text-stone md:text-[1.05rem]">
              I help businesses build their digital presence through
              distinctive brand identities, intuitive UI/UX design
              and responsive websites.
            </p>

            <p className="mt-6 text-[1rem] leading-[1.9] text-stone md:text-[1.05rem]">
              When you work with YORA, you work directly with me —
              from the first conversation and initial ideas to
              design, development and final launch.
            </p>

            <div className="mt-10">
              <span className="block h-px w-14 bg-gold/60" />

              <p className="mt-5 font-serif text-xl italic text-ivory/80">
                Personal attention. Thoughtful design.
                Meaningful experiences.
              </p>
            </div>
          </Reveal>
        {/* <p className="mt-3 text-[0.65rem] uppercase tracking-[0.25em] text-stone">
          Founder & Creative Lead
        </p> */}
        {/* Main statement */}
        {/* <div className="max-w-[1100px]">
          <p className="font-serif text-[clamp(2.5rem,5.5vw,5.5rem)] font-light leading-[1.15] tracking-[-0.02em] text-ivory">
            {words.map((w, i) => {
              const start = i / words.length;

              return (
                <Word
                  key={i}
                  word={w}
                  progress={scrollYProgress}
                  range={[start * 0.85, start * 0.85 + 0.15]}
                />
              );
            })}
          </p>
        </div> */}

        {/* Founder introduction */}

          

          

        
      </div>
    </section>
  );
}
