
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./reveal";
import { ArrowUpRight, Sparkles } from "lucide-react";

const EXPERTISE = [
  "Brand Identity",
  "Graphic Design",
  "UI/UX Design",
  "Web Development",
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const wmY = useTransform(scrollYProgress, [0, 1], [80, -120]);

  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-28 md:px-12 md:py-40"
    >
      <div className="hairline absolute inset-x-0 top-0" />

      {/* Background typography */}
      <motion.span
        aria-hidden="true"
        style={{
          y: wmY,
          WebkitTextStroke: "1px rgba(197,167,123,0.10)",
        }}
        className="pointer-events-none absolute -right-16 top-20 select-none font-serif text-[30rem] font-light leading-none text-transparent md:text-[48rem]"
      >
        Y
      </motion.span>

      <div ref={ref} className="relative mx-auto max-w-[1400px]">
        {/* Founder section */}
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">

          {/* Left column */}
          <Reveal className="md:col-span-4">
            <div className="flex items-center gap-3">
              <Sparkles size={15} className="text-gold" />
              <p className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">
                Behind the work
              </p>
            </div>

            <h3 className="mt-8 font-serif text-5xl font-light leading-tight text-ivory md:text-6xl">
              Bhavya
              <br />
              <span className="italic text-gold">Reddy.</span>
            </h3>

            <p className="mt-5 text-[0.65rem] uppercase tracking-[0.25em] text-stone">
              Founder & Creative Lead
            </p>

            {/* Experience detail */}
            <div className="mt-14 border-l border-gold/50 py-2 pl-5">
              <p className="font-serif text-5xl font-light text-ivory">
                04<span className="text-gold">+</span>
              </p>
              <p className="mt-2 text-[0.62rem] uppercase tracking-[0.22em] text-stone">
                Years of technical experience
              </p>
            </div>
          </Reveal>

          {/* Right column */}
          <Reveal className="md:col-span-7 md:col-start-6" delay={0.15}>
            <div className="space-y-5 sm:space-y-6 md:space-y-7">
  <p className="text-[0.9rem] leading-[1.85] text-stone sm:text-base sm:leading-[1.9] lg:text-[1.05rem] lg:leading-[1.95]">
    I'm Bhavya Reddy, the creative mind behind YORA.
    With nearly 4 years of full-stack development experience,
    I bring together creative thinking and technical expertise
    to create digital experiences that look beautiful and
    work seamlessly.
  </p>

  <p className="text-[0.9rem] leading-[1.85] text-stone sm:text-base sm:leading-[1.9] lg:text-[1.05rem] lg:leading-[1.95]">
    I help businesses express their identity through
    distinctive visual design, intuitive user experiences
    and thoughtfully crafted websites.
  </p>

  <p className="text-[0.9rem] leading-[1.85] text-stone sm:text-base sm:leading-[1.9] lg:text-[1.05rem] lg:leading-[1.95]">
    When you work with YORA, you work directly with me.
    From the first conversation to the final delivery,
    every project receives personal attention and
    thoughtful execution.
  </p>
</div>

            {/* Expertise */}
            <div className="mt-12">
              <p className="mb-5 text-[0.62rem] uppercase tracking-[0.28em] text-gold">
                What I bring together
              </p>

              <div className="flex flex-wrap gap-3">
                {EXPERTISE.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-gold/20 px-5 py-3 text-[0.65rem] uppercase tracking-[0.15em] text-stone transition-all duration-300 hover:border-gold/60 hover:text-ivory"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Closing statement */}
            <div className="mt-14 flex items-center justify-between border-t border-white/10 pt-8">
              <div>
                <p className="font-serif text-2xl italic text-ivory">
                  Thoughtfully yours,
                </p>
                <p className="mt-2 text-[0.65rem] uppercase tracking-[0.25em] text-gold">
                  Bhavya Reddy
                </p>
              </div>

              <a
                href="#contact"
                aria-label="Get in touch"
                className="group flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-300 hover:bg-gold hover:text-obsidian"
              >
                <ArrowUpRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
