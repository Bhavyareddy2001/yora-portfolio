"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Fingerprint, LayoutPanelTop, MonitorSmartphone, Sparkles } from "lucide-react";
import { EASE, SectionHeading } from "./reveal";

const Rings = () => (
  <svg viewBox="0 0 200 200" className="absolute -right-10 -top-10 h-56 w-56 text-gold/25 transition-all duration-700 group-hover:rotate-45 group-hover:text-gold/50" fill="none" stroke="currentColor">
    {[30, 50, 70, 90].map((r) => (
      <circle key={r} cx="100" cy="100" r={r} strokeWidth="0.8" />
    ))}
  </svg>
);

const Posters = () => (
  <div className="absolute right-6 top-6 flex gap-2 transition-transform duration-700 group-hover:-translate-y-1">
    {["bg-beige/70", "bg-gold/60", "bg-ivory/70"].map((c, i) => (
      <span key={c} className={`block h-20 w-12 ${c} transition-transform duration-700`} style={{ transform: `rotate(${(i - 1) * 6}deg)` }} />
    ))}
  </div>
);

const Wire = () => (
  <svg viewBox="0 0 200 140" className="absolute right-4 top-4 h-36 w-52 text-stone/40 transition-colors duration-700 group-hover:text-gold/70" fill="none" stroke="currentColor" strokeWidth="1">
    <rect x="4" y="4" width="192" height="132" rx="6" />
    <line x1="4" y1="26" x2="196" y2="26" />
    <rect x="16" y="40" width="80" height="12" />
    <rect x="16" y="60" width="56" height="6" />
    <rect x="112" y="40" width="72" height="80" />
    <rect x="16" y="84" width="40" height="36" />
    <rect x="62" y="84" width="40" height="36" />
  </svg>
);

const Orbit = () => (
  <svg viewBox="0 0 200 200" className="absolute -right-6 -top-6 h-56 w-56 text-gold/40" fill="none" stroke="currentColor">
    <ellipse cx="100" cy="100" rx="90" ry="34" strokeWidth="0.8" className="origin-center transition-transform duration-[1200ms] group-hover:rotate-[30deg]" />
    <ellipse cx="100" cy="100" rx="90" ry="34" strokeWidth="0.8" transform="rotate(60 100 100)" className="origin-center transition-transform duration-[1200ms] group-hover:rotate-[20deg]" />
    <circle cx="100" cy="100" r="6" fill="currentColor" />
    <circle cx="190" cy="100" r="3.5" fill="currentColor" />
  </svg>
);

const SERVICES: { no: string; title: string; text: string; icon: ReactNode; deco: ReactNode; tone: string }[] = [
  { no: "01", title: "Brand Identity", text: "Logo design, brand systems, visual identity, typography and brand guidelines.", icon: <Fingerprint size={22} strokeWidth={1.3} />, deco: <Rings />, tone: "from-brown/70 to-obsidian" },
  { no: "02", title: "Graphic Design", text: "Posters, brochures, advertisements, social media creatives and marketing materials.", icon: <LayoutPanelTop size={22} strokeWidth={1.3} />, deco: <Posters />, tone: "from-[#1a1512] to-obsidian" },
  { no: "03", title: "UI/UX Design", text: "Website interfaces, mobile app design, dashboards, wireframes and prototypes.", icon: <MonitorSmartphone size={22} strokeWidth={1.3} />, deco: <Wire />, tone: "from-[#16130f] to-obsidian" },
  { no: "04", title: "Digital Experiences", text: "Digital product concepts, landing pages, interactive experiences and creative web design.", icon: <Sparkles size={22} strokeWidth={1.3} />, deco: <Orbit />, tone: "from-brown/50 to-obsidian" },
];

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-24 md:px-12 md:py-28">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="02 — What We Create" lines={["Creative thinking.", <em key="e" className="font-normal italic text-gold">Exceptional design.</em>]} />

        <div className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.no}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: EASE, delay: (i % 2) * 0.12 }}
              whileHover={{ y: -6 }}
              className={`group relative min-h-[300px] overflow-hidden border border-white/[0.07] bg-gradient-to-br ${s.tone} p-8 transition-colors duration-700 hover:border-gold/40 md:p-10`}
            >
              {s.deco}
              <div className="relative z-10 flex h-full min-h-[240px] flex-col justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-obsidian">
                  {s.icon}
                </span>
                <div>
                  <p className="eyebrow mb-3 !text-stone">
                    <span className="text-gold">{s.no}</span> — Service
                  </p>
                  <h3 className="font-serif text-4xl font-light uppercase tracking-[0.08em] text-ivory md:text-5xl">{s.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">{s.text}</p>
                  <span className="mt-6 block h-px w-12 bg-gold/60 transition-all duration-700 group-hover:w-28" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
