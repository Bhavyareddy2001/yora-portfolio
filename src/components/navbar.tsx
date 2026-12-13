"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { EASE } from "./reveal";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE, delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-obsidian/75 backdrop-blur-xl" : "bg-transparent"
        }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-6 md:px-12" aria-label="Primary">
        <a href="#top" className="flex shrink-0 items-center">
          <Image
            src="/images/logo-header-gold.svg"
            alt="YORA — Design, Create, Inspire"
            width={220}
            height={65}
            priority
            className="h-auto w-[105px] object-contain sm:w-[135px] lg:w-[160px]"
          />
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {NAV.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group relative text-[0.72rem] uppercase tracking-[0.24em] text-stone transition-colors hover:text-ivory">
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-gold/50 px-6 py-2.5 text-[0.68rem] uppercase tracking-[0.24em] text-gold transition-colors hover:bg-gold hover:text-obsidian md:inline-block"
        >
          Let’s talk
        </a>

        <button
          type="button"
          className="text-ivory md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 pb-8 pt-2">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/5 py-4 font-serif text-3xl font-light text-ivory"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
