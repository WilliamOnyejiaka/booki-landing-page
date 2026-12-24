"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { services } from "@/lib/content";
import { Eyebrow, Reveal, SplitText } from "./motion";

function Card({
  s,
  i,
  total,
  progress,
}: {
  s: (typeof services)[number];
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.4, 1]);
  const objRotate = useTransform(scrollYProgress, [0, 1], [-30, 0]);
  const objY = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const target = 1 - (total - i) * 0.05;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  const yellow = i % 2 === 1;

  return (
    <div ref={ref} className="relative flex items-center justify-center px-4 py-3 md:sticky md:top-0 md:h-screen md:py-0">
      <motion.article
        style={{ scale, top: `calc(-5vh + ${i * 28}px)` }}
        className={`relative grid w-full max-w-6xl origin-top overflow-hidden rounded-[28px] max-md:!transform-none md:grid-cols-2 md:rounded-[36px] ${
          yellow ? "bg-primary text-ink" : "border border-white/10 bg-ink-2 text-white"
        }`}
      >
        <div className="relative z-10 flex flex-col justify-between gap-6 p-6 md:gap-10 md:p-12">
          <div className="flex items-center justify-between">
            <span className={`font-display text-sm font-bold tracking-[0.3em] ${yellow ? "text-ink/60" : "text-white/40"}`}>
              SERVICE / {s.tag}
            </span>
          </div>
          <div>
            <h3 className="font-display text-4xl font-extrabold leading-[0.95] md:text-6xl">{s.title}</h3>
            <p className={`mt-4 max-w-sm text-base leading-relaxed md:mt-5 md:text-lg ${yellow ? "text-ink/75" : "text-white/60"}`}>{s.desc}</p>
            <p className={`mt-3 max-w-sm text-sm leading-relaxed ${yellow ? "text-ink/60" : "text-white/40"}`}>{s.long}</p>
          </div>
          <a
            href="#waitlist"
            className={`group inline-flex w-fit items-center gap-3 rounded-full px-6 py-3 font-bold transition-all ${
              yellow ? "bg-ink text-primary" : "bg-primary text-ink"
            }`}
          >
            Try {s.title.split(" ")[0]}
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
        <div className="relative min-h-[240px] overflow-hidden md:min-h-[520px]">
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image src={s.photo} alt={s.title} fill className="object-cover" sizes="(min-width:768px) 50vw, 100vw" />
          </motion.div>
          <div className={`absolute inset-0 bg-gradient-to-r ${yellow ? "from-primary via-primary/10" : "from-ink-2 via-ink-2/10"} to-transparent`} />
          <motion.div style={{ rotate: objRotate, y: objY }} className="absolute bottom-6 right-6 w-36 md:w-52">
            <Image src={s.img} alt="" width={360} height={300} className="drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" />
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="services" className="relative pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <Eyebrow>Our Services</Eyebrow>
        </Reveal>
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-3xl font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.95]">
            <SplitText text="Everything you need in" />{" "}
            <SplitText text="one platform." className="text-primary" delay={0.25} />
          </h2>
          <Reveal delay={0.2} className="max-w-xs text-white/55">
            Seamlessly switch between services with a single account.
          </Reveal>
        </div>
      </div>
      <div ref={ref} className="relative mt-8">
        {services.map((s, i) => (
          <Card key={s.key} s={s} i={i} total={services.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
