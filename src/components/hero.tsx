"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Fingerprint,
  Palette,
  PanelsTopLeft,
  MonitorSmartphone,
} from "lucide-react";
import HeroSceneLoader from "./hero-scene-loader";
import { EASE, LineReveal } from "./reveal";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

export default function Hero() {
  return (
    <section id="top" className="relative isolate min-h-0 overflow-hidden sm:min-h-screen">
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
      <div className="absolute inset-x-0 top-0 z-0 h-[460px] w-full lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[60%] lg:[mask-image:linear-gradient(90deg,transparent_0%,black_24%)]">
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
        <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1500px] flex-col justify-start px-4 pb-8 pt-[440px] sm:px-8 sm:pt-[480px] md:px-12 lg:min-h-screen lg:justify-center lg:pb-0 lg:pt-40">
          <div className="max-w-[600px]">
            {/* <motion.p {...fade(0.2)} className="eyebrow mb-8 leading-relaxed">
Creative & Digital Design · Founded by Bhavya          </motion.p> */}

            <h1 className="whitespace-nowrap font-serif text-[clamp(2.1rem,9vw,3.5rem)] font-light leading-[0.95] tracking-[-0.025em] text-ivory lg:whitespace-normal lg:text-[clamp(1.8rem,6vw,6.5rem)]">
              <LineReveal
                inView={false}
                delay={0.35}
                lines={[
                  <>
                    Design
                    <br className="hidden lg:block" />
                    <span className="gold-text pr-[0.12em] font-normal italic">
                      Beyond
                    </span>
                    <br className="hidden lg:block" />
                    Ordinary.
                  </>,
                ]}
              />
            </h1>

            <motion.p {...fade(0.9)} className="mt-4 max-w-[27rem] text-[0.68rem] leading-[1.6] text-stone sm:mt-7 sm:text-[0.85rem] sm:leading-[1.8]">
              I’m Bhavya Reddy, a multidisciplinary creative building distinctive brand identities, impactful visuals, intuitive digital experiences and thoughtfully crafted websites.
            </motion.p>

            <motion.div {...fade(1.05)} className="mt-5 flex flex-nowrap items-center gap-3 sm:mt-8 sm:gap-x-7 sm:gap-y-4">
              <a
                href="#work"
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-3.5 py-3 text-[0.62rem] font-medium uppercase tracking-[0.06em] text-obsidian transition-all duration-500 hover:bg-ivory sm:gap-3 sm:px-8 sm:py-4 sm:text-[0.72rem] sm:tracking-[0.24em]"
              >
                Explore My Work
                <ArrowDownRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#about"
                className="group relative shrink-0 whitespace-nowrap text-[0.65rem] uppercase tracking-[0.08em] text-ivory sm:text-[0.72rem] sm:tracking-[0.24em]"             >
                Discover YORA
                <span className="absolute -bottom-2 left-0 h-px w-full origin-left bg-gold/60 transition-transform duration-500 group-hover:scale-x-50" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, rotateX: 25, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 1.3, ease: EASE }}
              style={{ perspective: 1000 }}
              className="relative z-20 mt-5 w-full max-w-[520px] self-center sm:mt-10 lg:absolute lg:bottom-10 lg:left-0 lg:right-0 lg:mx-auto lg:mt-0 lg:w-full lg:max-w-[760px]"
            >
              
            </motion.div>

          </div>
          <div className="mt-5 flex w-full items-center justify-between gap-1 rounded-2xl border border-gold/30 bg-[#17120f]/80 px-2.5 py-3 shadow-[0_15px_50px_rgba(197,167,123,0.15)] backdrop-blur-xl sm:mt-4 sm:gap-4 sm:px-6 sm:py-5">

                <motion.div
                  whileHover={{ scale: 1.2, y: -5, rotateY: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 text-gold sm:gap-2"
                >
                  <Fingerprint size={20}
                    className="sm:!h-[22px] sm:!w-[22px]" strokeWidth={1.4} />
                  <span className="whitespace-nowrap text-[0.52rem] uppercase tracking-[0.02em] sm:text-[0.68rem] sm:tracking-[0.2em]">
                    Brand Identity
                  </span>
                </motion.div>

                <div className="h-9 w-px bg-gold/30" />

                <motion.div
                  whileHover={{ scale: 1.2, y: -5, rotateY: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 text-gold sm:gap-2"
                >
                  <Palette size={20}
                    className="sm:!h-[22px] sm:!w-[22px]" strokeWidth={1.4} />
                  <span className="whitespace-nowrap text-[0.52rem] uppercase tracking-[0.02em] sm:text-[0.68rem] sm:tracking-[0.2em]">
                    Graphic Design
                  </span>
                </motion.div>
                <div className="h-9 w-px bg-gold/30" />

                <motion.div
                  whileHover={{ scale: 1.2, y: -5, rotateY: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 text-gold sm:gap-2"
                >
                  <MonitorSmartphone
                    size={20}
                    className="sm:!h-[22px] sm:!w-[22px]"
                    strokeWidth={1.4}
                  />
                  <span className="whitespace-nowrap text-[0.52rem] uppercase tracking-[0.02em] sm:text-[0.68rem] sm:tracking-[0.2em]">
                    Websites
                  </span>
                </motion.div>
                <div className="h-9 w-px bg-gold/30" />

                <motion.div
                  whileHover={{ scale: 1.2, y: -5, rotateY: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 text-gold sm:gap-2"
                >
                  <PanelsTopLeft size={20}
                    className="sm:!h-[22px] sm:!w-[22px]" strokeWidth={1.4} />
                  <span className="whitespace-nowrap text-[0.52rem] uppercase tracking-[0.02em] sm:text-[0.68rem] sm:tracking-[0.2em]">
                    UI/UX Design
                  </span>
                </motion.div>

              </div>
        </div>
        
      </div>
      
    </section>
    
  );
}
