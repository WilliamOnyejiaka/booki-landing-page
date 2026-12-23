"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { about } from "@/lib/content";
import { Magnetic, SplitText } from "./motion";

function StoreButton({ store }: { store: "apple" | "google" }) {
  return (
    <Magnetic>
      <span
        title="Coming soon"
        className="group inline-flex cursor-default items-center gap-3 rounded-2xl bg-ink px-5 py-3 text-white transition-transform hover:-translate-y-1"
      >
        {store === "apple" ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.25-2.54 1.27-2.6-.03-.01-2.43-.93-2.48-3.71ZM14.1 5.86c.64-.78 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.77-.97 2.82 1.03.08 2.07-.52 2.71-1.28Z" />
          </svg>
        ) : (
          <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden>
            <path d="M1 1.3 12.3 12 1 22.7c-.3-.2-.5-.6-.5-1.1V2.4c0-.5.2-.9.5-1.1Z" fill="#00d7fe" />
            <path d="m15.9 8.4-3.6 3.6L1 1.3c.3-.2.8-.2 1.2 0l13.7 7.1Z" fill="#32bb00" />
            <path d="m15.9 15.6-13.7 7.1c-.4.2-.9.2-1.2 0L12.3 12l3.6 3.6Z" fill="#ff3a44" />
            <path d="M20 12c0 .6-.3 1.1-.9 1.4l-3.2 2.2-3.6-3.6 3.6-3.6 3.2 2.2c.6.3.9.8.9 1.4Z" fill="#ffd500" />
          </svg>
        )}
        <span className="leading-tight">
          <span className="block text-[10px] uppercase tracking-wider text-white/60">{store === "apple" ? "Download on the" : "Get it on"}</span>
          <span className="block font-display text-lg font-bold">{store === "apple" ? "App Store" : "Google Play"}</span>
        </span>
      </span>
    </Magnetic>
  );
}

export default function AppDownload() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [180, -120]);
  const phoneR = useTransform(scrollYProgress, [0, 1], [14, -8]);
  const ringScale = useTransform(scrollYProgress, [0, 0.6], [0.4, 1.2]);

  return (
    <section ref={ref} className="relative overflow-hidden px-4 py-24">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[40px] bg-primary px-8 py-16 text-ink md:grid-cols-2 md:px-14">
        <motion.div style={{ scale: ringScale }} className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full border-[60px] border-ink/5" />
        <div className="relative">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-ink/60">Get the app</span>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[0.92]">
            <SplitText text="Seamless movement," /> <SplitText text="in your pocket." delay={0.2} />
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink/70">{about.invite}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <StoreButton store="google" />
            <StoreButton store="apple" />
          </div>
          <p className="mt-4 text-xs font-semibold text-ink/50">Download our app now on the Play Store and App Store for a better experience!</p>
        </div>
        <div className="relative flex h-[420px] justify-center md:h-[480px]">
          <motion.div style={{ y: phoneY, rotate: phoneR }} className="relative h-[520px] w-[260px] rounded-[44px] border-[10px] border-ink bg-ink shadow-[0_50px_100px_rgba(0,0,0,0.35)]">
            <div className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />
            <div className="relative h-full w-full overflow-hidden rounded-[34px]">
              <Image src="/images/driver4.webp" alt="Booki app in use" fill className="object-cover object-[70%_center]" sizes="260px" />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-ink/85 p-4 text-white backdrop-blur">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-primary">Driver arriving</span>
                  <span className="text-white/60">2 min</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div className="h-full bg-primary" animate={{ width: ["10%", "90%"] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
