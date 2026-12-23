"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Car, CreditCard, MapPinned, Route, Smartphone } from "lucide-react";
import { ease } from "./motion";
import { steps } from "@/lib/content";

const icons = [Smartphone, MapPinned, CreditCard, Route];

function StepCard({ i, progress, n }: { i: number; progress: MotionValue<number>; n: number }) {
  const s = steps[i];
  const Icon = icons[i];
  const center = (i + 1) / (n + 1);
  const rotate = useTransform(progress, [center - 0.25, center, center + 0.25], [8, 0, -8]);
  const scale = useTransform(progress, [center - 0.25, center, center + 0.25], [0.9, 1, 0.9]);
  return (
    <motion.div
      style={{ rotate, scale }}
      className="group relative flex h-[62vh] min-h-[420px] w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 p-8 transition-colors duration-500 hover:border-primary/50 sm:w-[420px] md:p-10"
    >
      <div className="pointer-events-none absolute -right-10 -top-16 font-display text-[16rem] font-extrabold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-primary/10">
        {i + 1}
      </div>
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-ink transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
        <Icon size={30} />
      </div>
      <div>
        <span className="font-display text-sm font-bold tracking-[0.3em] text-primary">STEP 0{i + 1}</span>
        <h3 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">{s.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-white/55">{s.desc}</p>
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -dist]);
  const carLeft = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <div id="how">
    <section ref={section} className="relative hidden md:block" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-center gap-6 pl-5 pr-[10vw] md:gap-10 md:pl-[8vw]">
          <div className="w-[85vw] shrink-0 sm:w-[520px]">
            <span className="font-display text-sm font-bold tracking-[0.3em] text-primary">HOW IT WORKS</span>
            <h2 className="mt-5 font-display text-[clamp(3rem,7vw,6rem)] font-extrabold leading-[0.9]">
              Simpler <br />
              <span className="text-outline">than</span> <span className="text-primary">ever.</span>
            </h2>
            <p className="mt-6 max-w-sm text-lg text-white/55">Booking your next ride or delivery is simpler than ever. Scroll to ride along →</p>
          </div>
          {steps.map((_, i) => (
            <StepCard key={i} i={i} progress={smooth} n={steps.length} />
          ))}
          <div className="flex w-[70vw] shrink-0 flex-col items-start justify-center sm:w-[420px]">
            <h3 className="font-display text-5xl font-extrabold leading-[0.95]">
              That&apos;s it. <br />
              <span className="text-primary">You&apos;re moving.</span>
            </h3>
            <a href="#waitlist" className="mt-8 rounded-full bg-primary px-7 py-4 font-bold text-ink transition-transform hover:scale-105">
              Join the waitlist →
            </a>
          </div>
        </motion.div>

        {/* road progress with driving car */}
        <div className="mx-auto mt-12 w-[min(90vw,900px)]">
          <div className="relative h-[3px] rounded-full bg-white/10">
            <motion.div className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: carLeft }} />
            <motion.div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: carLeft }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-ink shadow-[0_0_30px_rgba(255,225,1,0.6)]">
                <Car size={20} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

    {/* phones: a simple vertical walkthrough instead of the pinned sideways scroll */}
    <section className="relative px-5 py-20 md:hidden">
      <span className="font-display text-sm font-bold tracking-[0.3em] text-primary">HOW IT WORKS</span>
      <h2 className="mt-4 font-display text-[clamp(2.6rem,12vw,3.5rem)] font-extrabold leading-[0.9]">
        Simpler <span className="text-outline">than</span> <span className="text-primary">ever.</span>
      </h2>
      <p className="mt-5 text-base text-white/55">Booking your next ride or delivery is simpler than ever.</p>
      <ol className="relative mt-10 space-y-4">
        <span className="absolute bottom-8 left-[31px] top-8 w-[3px] rounded-full bg-white/10" aria-hidden />
        {steps.map((st, i) => {
          const Icon = icons[i];
          return (
            <motion.li
              key={st.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease }}
              className="relative flex gap-4 rounded-[24px] border border-white/10 bg-ink-2 p-4"
            >
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-ink">
                <Icon size={22} />
              </span>
              <span>
                <span className="font-display text-xs font-bold tracking-[0.25em] text-primary">STEP 0{i + 1}</span>
                <span className="mt-1 block font-display text-2xl font-extrabold">{st.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-white/55">{st.desc}</span>
              </span>
            </motion.li>
          );
        })}
      </ol>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-3xl font-extrabold leading-[0.95]">
          That&apos;s it. <span className="text-primary">You&apos;re moving.</span>
        </h3>
        <a href="#waitlist" className="rounded-full bg-primary px-6 py-3.5 font-bold text-ink">
          Join the waitlist →
        </a>
      </div>
    </section>
    </div>
  );
}
