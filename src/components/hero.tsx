"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import HeroSceneLoader from "./hero-scene-loader";
import { EASE, LineReveal } from "./reveal";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

export default function Hero() {
  return (
    <section id="top" className="relative isolate min-h-screen overflow-hidden">
      {/* Studio wall — static, so the 3D objects animate against a stable backdrop */}
      <div className="absolute inset-0 -z-20 bg-[#0b0908]" />
      <div
        className="absolute inset-0 -z-20 lg:hidden"
        style={{
          background:
            "radial-gradient(90% 40% at 50% 22%, rgba(232,185,155,0.2) 0%, rgba(56,37,31,0.3) 50%, transparent 80%), linear-gradient(180deg, #120d0b 0%, #0a0807 100%)",
        }}
      />
      <div
        className="absolute inset-0 -z-20 hidden lg:block"
        style={{
          background:
            "radial-gradient(60% 70% at 72% 42%, rgba(232,185,155,0.2) 0%, rgba(56,37,31,0.35) 45%, transparent 75%), linear-gradient(180deg, #120d0b 0%, #0a0807 100%)",
        }}
      />
      <div
        className="absolute inset-0 -z-20 opacity-[0.5]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(197,167,123,0.05) 0px, rgba(197,167,123,0.05) 1px, transparent 1px, transparent 220px)",
          maskImage: "linear-gradient(180deg, black 0%, black 70%, transparent 100%)",
        }}
      />
      {/* wall lamp glow + vignette */}
      <div className="pointer-events-none absolute right-[8%] top-0 -z-10 h-[38vh] w-[1px] bg-gradient-to-b from-gold/50 to-transparent" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgba(0,0,0,0.75)_100%)]" />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-36 bg-gradient-to-b from-obsidian/90 to-transparent" />

      {/* 3D scene */}
      <div className="relative z-0 h-[52vh] min-h-[380px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%] lg:[mask-image:linear-gradient(90deg,transparent_0%,black_24%)]">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
        >
          <HeroSceneLoader />
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent lg:h-1/4" />
      </div>

      {/* Copy */}
      <div className="relative z-10 lg:min-h-screen">
<div className="mx-auto flex min-h-[90vh] max-w-[1500px] flex-col justify-center px-6 pb-16 pt-28 md:px-12 lg:min-h-screen lg:pb-0 lg:pt-28">         
  <div className="max-w-[600px]">
          {/* <motion.p {...fade(0.2)} className="eyebrow mb-8 leading-relaxed">
Creative & Digital Design · Founded by Bhavya          </motion.p> */}

          <h1 className="font-serif text-[clamp(3rem,6.5vw,6.5rem)] font-light leading-[0.95] tracking-[-0.025em] text-ivory">
            <LineReveal
              inView={false}
              delay={0.35}
              lines={[
                "Design",
                <span key="b" className="gold-text pr-[0.12em] font-normal italic">
                  Beyond
                </span>,
                "Ordinary.",
              ]}
            />
          </h1>

          <motion.p {...fade(0.9)} className="mt-7 max-w-[27rem] text-[0.85rem] leading-[1.8] text-stone">
            I’m Bhavya Reddy, a multidisciplinary creative designer building distinctive brand identities, meaningful
            visuals and thoughtful digital experiences.
          </motion.p>

          <motion.div {...fade(1.05)} className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-obsidian transition-all duration-500 hover:bg-ivory"
            >
              Explore My Work
              <ArrowDownRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#about"
              className="group relative text-[0.72rem] uppercase tracking-[0.24em] text-ivory"
            >
              Discover YORA
              <span className="absolute -bottom-2 left-0 h-px w-full origin-left bg-gold/60 transition-transform duration-500 group-hover:scale-x-50" />
            </a>
          </motion.div>

          <motion.p {...fade(1.25)} className="mt-14 text-[0.64rem] uppercase tracking-[0.3em] text-stone/80">
            Brand Identity · Graphic Design · UI/UX Design
          </motion.p>
          
        </div>
        </div>
      </div>
    </section>
  );
}
