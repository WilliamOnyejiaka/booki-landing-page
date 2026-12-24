"use client";

import { motion } from "motion/react";
import CountUp from "../CountUp";

const stats = [
  { to: 300, suffix: "+", label: "Riders & drivers on the waitlist" },
  { to: 5, prefix: "<", suffix: " min", label: "Average pickup time" },
  { to: 5, suffix: "+", label: "Cities for intercity travel" },
  { to: 24, suffix: "/7", label: "Support, a tap away" },
];

export default function Stats() {
  return (
    <section className="relative py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-[32px] border border-white/10 bg-white/10 md:grid-cols-4" style={{ marginInline: "max(1.25rem, calc((100% - 72rem)/2))" }}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden bg-ink p-8 md:p-10"
          >
            <span className="absolute inset-x-0 bottom-0 h-0 bg-primary transition-all duration-500 ease-out group-hover:h-full" />
            <div className="relative whitespace-nowrap font-display text-4xl font-extrabold text-primary transition-colors duration-500 group-hover:text-ink lg:text-5xl">
              <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <p className="relative mt-3 text-sm text-white/55 transition-colors duration-500 group-hover:text-ink/70">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
