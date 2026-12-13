"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";
import { Pin } from "lucide-react";
import { EMAIL, SOCIALS } from "@/lib/site";
import { Reveal, SectionHeading } from "./reveal";
import ContactForm from "./contact-form";
import Image from "next/image";
import Link from "next/link";


const ICONS = {
  Instagram,
  LinkedIn: Linkedin,
  Pinterest: Pin,
} as const;

function Badge() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full animate-[spin_24s_linear_infinite]" aria-hidden>
      <defs>
        <path id="badge-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
      </defs>
      <text fontSize="12.5" fill="#C5A77B" style={{ fontFamily: "var(--font-sans)" }}>
        <textPath href="#badge-circle" textLength="468" lengthAdjust="spacing">LET’S CREATE · SOMETHING EXTRAORDINARY ·</textPath>
      </text>
    </svg>
  );
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], [120, 0]);

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden px-6 pb-0 pt-28 md:px-12 md:pt-40">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(60%_70%_at_50%_100%,rgba(197,167,123,0.16),transparent_70%)]" />
      {/* Background YORA Logo */}
      {/* <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/logo-header-gold.svg"
          alt=""
          width={1200}
          height={400}
          className="w-[110%] max-w-[1200px] object-contain opacity-[0.07]"
        />
      </div> */}
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <SectionHeading eyebrow="04 — Start Something Extraordinary" lines={["Have an idea?", <em key="l" className="font-normal italic text-gold">Let’s create it.</em>]} />
        {/* <div className="mt-16">
          <ContactForm />
        </div> */}
        <div className="grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7" delay={0.1}>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${EMAIL}?subject=Project%20enquiry`}
                className="group inline-flex items-center gap-3 rounded-full bg-gold px-9 py-5 text-[0.74rem] font-medium uppercase tracking-[0.24em] text-obsidian transition-colors duration-500 hover:bg-ivory"
              >
                Start a project
                <ArrowUpRight size={17} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 text-ivory transition-colors hover:text-gold">
                <Mail size={18} strokeWidth={1.4} className="text-gold" />
                <span className="font-serif text-2xl md:text-3xl">{EMAIL}</span>
              </a>
            </div>

            <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
              {SOCIALS.map((s) => {
                const Icon = ICONS[s.label as keyof typeof ICONS];
                const inner = (
                  <>
                    <Icon size={17} strokeWidth={1.4} className="text-gold" />
                    <span className="text-[0.7rem] uppercase tracking-[0.24em]">{s.label}</span>
                    <span className="text-xs normal-case tracking-normal text-stone/70">{s.handle}</span>
                  </>
                );
                return (
                  <li key={s.label}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-stone transition-colors hover:text-ivory">
                        {inner}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-3 text-stone" aria-label={`${s.label} link coming soon`}>
                        {inner}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <motion.div
            className="relative mx-auto aspect-square w-48 md:col-span-4 md:col-start-9 md:w-64"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <Badge />
            <span className="absolute inset-0 flex items-center justify-center font-serif text-6xl italic text-gold">Y.</span>
          </motion.div>
        </div>
      </div>

      {/* closing wordmark */}
      <motion.div
        style={{ y: wordY }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.4 }}
        aria-hidden
        className="relative mt-16 select-none text-center md:mt-20"
      >
        {/* <span className="gold-text block translate-y-[0.18em] font-serif text-[clamp(6rem,24vw,22rem)] font-light leading-[0.78] tracking-[0.04em]">
          YORA
        </span> */}
        <div className="flex justify-center">

          <Image
            src="/images/logo-header-gold.svg"
            alt="YORA"
            width={900}
            height={300}
            className="h-auto w-[85%] max-w-[900px] object-contain"
            priority
          />
        </div>
        <div className="flex justify-center">

        </div>
      </motion.div>
    </section>
  );
}
