"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs, PHONE, WHATSAPP } from "@/lib/content";
import { Eyebrow, Reveal, SplitText } from "./motion";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-20 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
          </Reveal>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[0.95]">
            <SplitText text="Questions?" /> <SplitText text="Answered." className="text-primary" delay={0.15} />
          </h2>
          <Reveal delay={0.15} className="mt-6 max-w-sm text-lg text-white/55">
            Quick answers about booking rides, sending packages and reserving seats.
          </Reveal>
          <Reveal delay={0.25} className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <p className="font-semibold">We are here to help</p>
            <p className="mt-1 text-sm text-white/50">Mon – Fri (9am – 5pm)</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-ink transition-transform hover:scale-105">
              WhatsApp {PHONE}
            </a>
          </Reveal>
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <button onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center justify-between gap-6 py-7 text-left" aria-expanded={isOpen}>
                  <span className={`font-display text-xl font-bold transition-colors md:text-2xl ${isOpen ? "text-primary" : "group-hover:text-primary"}`}>{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 135 : 0, backgroundColor: isOpen ? "#ffe101" : "rgba(255,255,255,0.06)", color: isOpen ? "#0a0a0a" : "#fff" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                  >
                    <Plus size={20} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-7 text-lg leading-relaxed text-white/60">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
