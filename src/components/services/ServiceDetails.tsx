"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { services } from "@/lib/content";
import { SplitText } from "../motion";

const perks: Record<string, string[]> = {
  ride: ["Top-rated, verified drivers", "Average pickup under 5 minutes", "Every trip tracked and insured", "Cashless, secure payments"],
  delivery: ["Packages, documents or gifts", "Real-time tracking for peace of mind", "Anywhere in the city", "Handled with the highest security standards"],
  ticket: ["Comfortable intercity buses", "Choose your own seat", "Pay online, skip the queues", "Travel across 5+ cities"],
};

/** Interactive bus layout: tap seats to reserve them */
function SeatPicker() {
  const taken = new Set([2, 5, 6, 11, 14, 17]);
  const [picked, setPicked] = useState<number[]>([9]);
  const toggle = (n: number) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : p.length >= 4 ? p : [...p, n]));
  return (
    <div className="rounded-[28px] border border-white/10 bg-ink/80 p-5 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold uppercase tracking-wider text-white/50">Aba → Port Harcourt</span>
        <span className="rounded-full bg-primary/15 px-2.5 py-1 font-bold text-primary">Pick your seat</span>
      </div>
      <div className="mt-4 grid grid-cols-[repeat(2,1fr)_0.6fr_repeat(2,1fr)] gap-2">
        {Array.from({ length: 20 }).map((_, i) => {
          const n = i + 1;
          const col = i % 4;
          const isTaken = taken.has(n);
          const isPicked = picked.includes(n);
          return (
            <motion.button
              key={n}
              type="button"
              disabled={isTaken}
              onClick={() => toggle(n)}
              whileTap={{ scale: 0.85 }}
              animate={{ backgroundColor: isPicked ? "#ffe101" : isTaken ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.1)", color: isPicked ? "#0a0a0a" : isTaken ? "rgba(255,255,255,0.2)" : "#fff" }}
              className={`relative h-10 rounded-t-xl rounded-b-md text-xs font-bold ${col === 2 ? "col-start-4" : ""} ${isTaken ? "cursor-not-allowed" : ""}`}
              aria-label={`Seat ${n}${isTaken ? " taken" : ""}`}
              aria-pressed={isPicked}
            >
              {n}
              <AnimatePresence>
                {isPicked && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-primary">
                    <Check size={10} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-white/60">
          Selected:{" "}
          <motion.b key={picked.join()} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-primary">
            {picked.length ? [...picked].sort((a, b) => a - b).join(", ") : "none"}
          </motion.b>
        </span>
        <span className="text-xs text-white/35">Max 4</span>
      </div>
    </div>
  );
}

function Detail({ s, i }: { s: (typeof services)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(30% 30% 30% 30% round 200px)", "inset(0% 0% 0% 0% round 36px)"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const objY = useTransform(scrollYProgress, [0, 1], [160, -160]);
  const objR = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const bigX = useTransform(scrollYProgress, [0, 1], i % 2 ? ["-20%", "10%"] : ["10%", "-20%"]);
  const flip = i % 2 === 1;

  return (
    <section ref={ref} id={s.key} className="relative overflow-hidden py-24 md:py-32">
      <motion.div style={{ x: bigX }} className="text-outline pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[20vw] font-extrabold leading-none">
        {s.title}
      </motion.div>
      <div className={`relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 ${flip ? "lg:[direction:rtl]" : ""}`}>
        <div className="relative [direction:ltr]">
          <motion.div style={{ clipPath: clip }} className="relative aspect-[4/5] overflow-hidden md:aspect-[5/5]">
            <motion.div style={{ y: imgY }} className="absolute -inset-y-[12%] inset-x-0">
              <Image src={s.photo} alt={s.title} fill className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            {s.key === "ticket" && (
              <div className="absolute inset-x-4 bottom-4 md:inset-x-8 md:bottom-8">
                <SeatPicker />
              </div>
            )}
          </motion.div>
          <motion.div style={{ y: objY, rotate: objR }} className={`pointer-events-none absolute -top-10 w-36 md:w-52 ${flip ? "-left-6" : "-right-6"}`}>
            <Image src={s.img} alt="" width={360} height={300} className="drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
          </motion.div>
        </div>

        <div className="[direction:ltr]">
          <span className="font-display text-sm font-bold tracking-[0.3em] text-primary">SERVICE / {s.tag}</span>
          <h2 className="mt-5 font-display text-[clamp(2.75rem,6vw,5.5rem)] font-extrabold leading-[0.92]">
            <SplitText text={s.title} />
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-white/75">{s.desc}</p>
          <p className="mt-4 text-white/50">{s.long}</p>
          <ul className="mt-8 space-y-3">
            {perks[s.key].map((p, j) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + j * 0.08, duration: 0.6 }}
                className="flex items-center gap-3"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + j * 0.08, type: "spring", stiffness: 300 }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-ink"
                >
                  <Check size={15} strokeWidth={3} />
                </motion.span>
                <span className="text-white/80">{p}</span>
              </motion.li>
            ))}
          </ul>
          <Link href="/#waitlist" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-primary py-4 pl-7 pr-4 font-bold text-ink">
            Get early access
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-primary transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetails() {
  return (
    <>
      {services.map((s, i) => (
        <Detail key={s.key} s={s} i={i} />
      ))}
    </>
  );
}
