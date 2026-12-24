"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { about, values } from "@/lib/content";
import { Reveal, ScrollWord } from "./motion";

const text = about.story;
const highlight = new Set(["simple", "idea:", "everyone.", "seamlessly", "confidence"]);

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: imgP } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const clip = useTransform(imgP, [0.05, 0.45], ["inset(18% 22% 18% 22% round 48px)", "inset(0% 0% 0% 0% round 0px)"]);
  const imgY = useTransform(imgP, [0, 1], ["-15%", "15%"]);
  const titleScale = useTransform(imgP, [0.2, 0.5], [0.7, 1]);
  const titleOpacity = useTransform(imgP, [0.28, 0.45, 0.75, 0.85], [0, 1, 1, 0]);

  return (
    <section id="about" className="relative">
      <div ref={ref} className="mx-auto max-w-5xl px-5 py-20 md:py-32 md:px-8 md:py-44">
        <span className="font-display text-sm font-bold tracking-[0.3em] text-primary">OUR STORY</span>
        <p className="mt-8 font-display text-[clamp(1.9rem,4.4vw,3.75rem)] font-bold leading-[1.15]">
          {words.map((w, i) => {
            const start = i / words.length;
            return (
              <ScrollWord key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]} highlight={highlight.has(w)}>
                {w}
              </ScrollWord>
            );
          })}
        </p>
      </div>

      {/* clip-path expanding image */}
      <div ref={imgRef} className="relative h-[200vh]">
        <motion.div style={{ clipPath: clip }} className="sticky top-0 h-screen overflow-hidden">
          <motion.div style={{ y: imgY }} className="absolute inset-[-15%_0]">
            <Image src="/images/driver4.webp" alt="Happy customer booking on the Booki app" fill className="object-cover" sizes="100vw" />
          </motion.div>
          <div className="absolute inset-0 bg-ink/55" />
          <motion.div style={{ scale: titleScale, opacity: titleOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <h2 className="font-display text-[clamp(2.75rem,8vw,7rem)] font-extrabold leading-[0.9]">
              Move with <span className="text-primary">confidence.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-white/80">
              To provide safe, reliable, and effortless transportation and delivery solutions for every journey.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-[32px] border border-white/10 bg-white/10 px-0 md:grid-cols-3" style={{ marginInline: "max(1.25rem, calc((100% - 72rem)/2))" }}>
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1} className="group relative h-full bg-ink p-10 transition-colors duration-500 hover:bg-primary">
            <span className="font-display text-6xl font-extrabold text-white/10 transition-colors group-hover:text-ink/20">0{i + 1}</span>
            <h3 className="mt-6 font-display text-3xl font-bold transition-colors group-hover:text-ink">{v.title}</h3>
            <p className="mt-3 text-white/55 transition-colors group-hover:text-ink/70">{v.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
