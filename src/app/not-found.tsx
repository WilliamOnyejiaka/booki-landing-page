"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div className="flex items-center font-display text-[30vw] font-extrabold leading-none md:text-[18rem]">
        <span>4</span>
        {/* the Booki toggle stands in for the zero, flicking on and off */}
        <span className="relative mx-2 inline-block h-[0.55em] w-[1.1em] rounded-full bg-primary">
          <motion.span
            className="absolute top-1/2 h-[0.38em] w-[0.38em] -translate-y-1/2 rounded-full bg-ink"
            animate={{ left: ["0.08em", "0.64em", "0.08em"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span>4</span>
      </div>
      <div className="relative mt-8 h-1 w-full max-w-xl overflow-hidden rounded-full bg-white/10">
        <motion.div className="absolute top-0 h-full w-24 rounded-full bg-primary" animate={{ left: ["-20%", "110%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
      </div>
      <h1 className="mt-10 font-display text-4xl font-extrabold md:text-5xl">Wrong turn.</h1>
      <p className="mt-3 max-w-md text-white/55">This road doesn&apos;t lead anywhere. Let&apos;s get you back on the move.</p>
      <Link href="/" className="mt-8 rounded-full bg-primary px-7 py-4 font-bold text-ink transition-transform hover:scale-105">
        Take me home →
      </Link>
    </section>
  );
}
