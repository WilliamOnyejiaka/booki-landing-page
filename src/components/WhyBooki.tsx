"use client";

import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { BadgeCheck, CreditCard, Headset, Map, ShieldCheck, Zap } from "lucide-react";
import { features } from "@/lib/content";
import { Eyebrow, Reveal, SplitText } from "./motion";

/** photos used only here, so this section doesn't repeat the hero's */
const photos = [
  { src: "/images/backseat.webp", alt: "Passenger relaxing in the back seat with her seatbelt on", pos: "50% 40%" },
  { src: "/images/friends-car.webp", alt: "Friends laughing together on a ride", pos: "30% 50%" },
  { src: "/images/phone-tracking.webp", alt: "Two friends following their trip on a phone", pos: "50% 50%" },
  { src: "/images/buses.webp", alt: "Intercity buses lined up at a terminal", pos: "35% 50%" },
];

const iconMap = { zap: Zap, shield: ShieldCheck, card: CreditCard, badge: BadgeCheck, map: Map, headset: Headset };

function SpotlightCard({ f, i }: { f: (typeof features)[number]; i: number }) {
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const bg = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, rgba(255,225,1,0.18), transparent 70%)`;
  const Icon = iconMap[f.icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -25 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(-200);
        my.set(-200);
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 [transform-style:preserve-3d]"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-ink">
        <Icon size={22} />
      </div>
      <h3 className="relative mt-6 font-display text-2xl font-bold">{f.title}</h3>
      <p className="relative mt-2 text-white/55">{f.desc}</p>
    </motion.div>
  );
}

export default function WhyBooki() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const col1 = useTransform(scrollYProgress, [0, 1], [120, -220]);
  const col2 = useTransform(scrollYProgress, [0, 1], [-160, 160]);
  const rot = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section id="why" ref={ref} className="relative overflow-hidden py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-[1fr_1.15fr]">
        {/* parallax photo columns */}
        <div className="relative hidden h-[760px] gap-5 lg:flex">
          <motion.div style={{ y: col1 }} className="flex flex-1 flex-col gap-5">
            {photos.slice(0, 2).map((ph) => (
              <div key={ph.src} className="relative h-[380px] overflow-hidden rounded-[28px]">
                <Image src={ph.src} alt={ph.alt} fill className="object-cover transition-transform duration-700 hover:scale-110" style={{ objectPosition: ph.pos }} sizes="(min-width:1024px) 300px, 50vw" />
              </div>
            ))}
          </motion.div>
          <motion.div style={{ y: col2 }} className="flex flex-1 flex-col gap-5 pt-24">
            {photos.slice(2).map((ph) => (
              <div key={ph.src} className="relative h-[380px] overflow-hidden rounded-[28px]">
                <Image src={ph.src} alt={ph.alt} fill className="object-cover transition-transform duration-700 hover:scale-110" style={{ objectPosition: ph.pos }} sizes="(min-width:1024px) 300px, 50vw" />
              </div>
            ))}
          </motion.div>
          <motion.div
            style={{ rotate: rot }}
            className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-center text-ink shadow-[0_0_80px_rgba(255,225,1,0.4)]"
          >
            <div>
              <div className="font-display text-4xl font-extrabold leading-none">&lt;5</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider">min pickup</div>
            </div>
          </motion.div>
        </div>

        <div>
          <Reveal>
            <Eyebrow>Why Booki</Eyebrow>
          </Reveal>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[0.95]">
            <SplitText text="Safety and comfort," /> <SplitText text="above everything." className="text-primary" delay={0.2} />
          </h2>
          <Reveal delay={0.15} className="mt-6 max-w-lg text-lg text-white/55">
            We prioritize your safety and comfort above everything else. Experience the difference with our premium service standards.
          </Reveal>
          <div className="mt-12 grid gap-4 [perspective:1000px] sm:grid-cols-2">
            {features.map((f, i) => (
              <SpotlightCard key={f.title} f={f} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
