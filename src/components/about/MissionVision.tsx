"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Compass, Target } from "lucide-react";
import { about } from "@/lib/content";
import { Eyebrow, Reveal, SplitText } from "../motion";

function TiltCard({ kind, text, yellow, index }: { kind: string; text: string; yellow: boolean; index: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 15 });
  const shineX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const Icon = index === 0 ? Target : Compass;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotate: index === 0 ? -4 : 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.15 }}
      className="[perspective:1200px]"
    >
      <motion.article
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`group relative h-full min-h-[420px] overflow-hidden rounded-[36px] p-10 md:p-12 ${
          yellow ? "bg-primary text-ink" : "border border-white/10 bg-ink-2 text-white"
        }`}
      >
        <motion.div
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ left: shineX }}
        />
        <div
          className={`pointer-events-none absolute -bottom-10 -right-4 font-display text-[11rem] font-extrabold leading-none ${
            yellow ? "text-ink/10" : "text-white/[0.04]"
          }`}
        >
          {kind}
        </div>
        <div style={{ transform: "translateZ(60px)" }} className="relative">
          <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${yellow ? "bg-ink text-primary" : "bg-primary text-ink"}`}>
            <Icon size={30} />
          </div>
          <h3 className="mt-10 font-display text-sm font-bold uppercase tracking-[0.3em] opacity-60">Our {kind}</h3>
          <p className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">{text}</p>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function MissionVision() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-40%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-20 md:py-32">
      <motion.div style={{ x }} className="text-outline pointer-events-none absolute top-10 whitespace-nowrap font-display text-[18vw] font-extrabold leading-none">
        PURPOSE · DRIVEN · PURPOSE · DRIVEN
      </motion.div>
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <Eyebrow>What drives us</Eyebrow>
        </Reveal>
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.95]">
          <SplitText text="A clear mission." /> <SplitText text="A bold vision." className="text-primary" delay={0.2} />
        </h2>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <TiltCard kind="Mission" text={about.mission} yellow index={0} />
          <TiltCard kind="Vision" text={about.vision} yellow={false} index={1} />
        </div>
      </div>
    </section>
  );
}
