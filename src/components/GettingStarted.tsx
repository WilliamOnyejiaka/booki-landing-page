"use client";

import { AnimatePresence, motion, useInView, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Check, Download, MapPin, Navigation, UserRound } from "lucide-react";
import { appSteps } from "@/lib/content";
import { Eyebrow, SplitText } from "./motion";

const icons = [Download, UserRound, MapPin, Navigation];

function StepBlock({ i, onActive }: { i: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  const s = appSteps[i];
  const Icon = icons[i];
  return (
    <div ref={ref} className="flex items-center py-6 md:min-h-[70vh] md:py-0">
      <motion.div
        initial={{ opacity: 0.25 }}
        animate={{ opacity: inView ? 1 : 0.25, x: inView ? 0 : -20 }}
        transition={{ duration: 0.5 }}
        className="max-w-md"
      >
        <div className="flex items-center gap-4">
          <span className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-500 ${inView ? "bg-primary text-ink" : "bg-white/5 text-white/50"}`}>
            <Icon size={24} />
          </span>
          <span className="font-display text-sm font-bold tracking-[0.3em] text-primary">STEP 0{i + 1}</span>
        </div>
        <h3 className="mt-5 font-display text-3xl font-extrabold md:mt-6 md:text-5xl">{s.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-white/55 md:mt-4 md:text-lg">{s.desc}</p>
      </motion.div>
    </div>
  );
}

/* ---------- phone screens ---------- */

function InstallScreen() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 bg-gradient-to-b from-ink-2 to-ink">
      <div className="relative flex h-28 w-28 items-center justify-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
          <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
          <motion.circle cx="50" cy="50" r="46" fill="none" stroke="#ffe101" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, ease: "easeInOut" }} />
        </svg>
        <div className="flex h-20 w-20 items-center justify-center rounded-[22px] bg-primary">
          <div className="relative h-6 w-12 rounded-full bg-ink">
            <motion.span className="absolute top-1 h-4 w-4 rounded-full bg-primary" initial={{ left: 4 }} animate={{ left: 28 }} transition={{ delay: 2.2, type: "spring", stiffness: 300, damping: 18 }} />
          </div>
        </div>
      </div>
      <div className="text-center">
        <p className="font-display text-xl font-bold">Booki</p>
        <motion.p className="text-xs text-white/50" initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ duration: 2.3, times: [0, 0.95, 1] }}>
          Installing…
        </motion.p>
      </div>
      <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2.4, type: "spring" }} className="rounded-full bg-primary px-8 py-2.5 text-sm font-bold text-ink">
        Open
      </motion.span>
      <p className="text-[10px] text-white/40">Free on Android & iOS</p>
    </div>
  );
}

function Typed({ text, delay }: { text: string; delay: number }) {
  return (
    <span>
      {text.split("").map((c, i) => (
        <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + i * 0.05, duration: 0.01 }}>
          {c}
        </motion.span>
      ))}
    </span>
  );
}

function AccountScreen() {
  const fields = [
    ["Full name", "Ngozi Obi"],
    ["Phone number", "0812 345 6789"],
    ["Email", "ngozi@mail.com"],
  ];
  return (
    <div className="flex h-full flex-col bg-ink-2 px-5 pt-14">
      <div className="relative grid grid-cols-2 rounded-full bg-white/5 p-1 text-xs font-bold">
        <motion.span className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-primary" initial={{ x: "100%" }} animate={{ x: "0%" }} transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 25 }} />
        <span className="relative py-2 text-center text-ink">Sign up</span>
        <span className="relative py-2 text-center text-white/50">Sign In</span>
      </div>
      <p className="mt-6 font-display text-2xl font-bold">Create account</p>
      <p className="text-xs text-white/50">Takes less than a minute</p>
      <div className="mt-5 space-y-3">
        {fields.map(([l, v], i) => (
          <motion.div key={l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.15 }} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <p className="text-[9px] uppercase tracking-wider text-white/40">{l}</p>
            <p className="h-5 text-sm">
              <Typed text={v} delay={0.9 + i * 0.8} />
            </p>
          </motion.div>
        ))}
      </div>
      <motion.div initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-ink">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 3.3, type: "spring" }}>
          <Check size={16} />
        </motion.span>
        Continue
      </motion.div>
    </div>
  );
}

function LocationScreen() {
  return (
    <div className="relative h-full overflow-hidden bg-[#141414] [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 260 520" preserveAspectRatio="none" aria-hidden>
        <path d="M0 180 L260 230 M60 0 L110 520 M0 380 L260 330 M190 0 L170 520" stroke="rgba(255,255,255,0.12)" strokeWidth="10" />
      </svg>
      {[0, 1].map((i) => (
        <motion.span key={i} className="absolute left-1/2 top-[45%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/60 bg-primary/10" initial={{ scale: 0.2, opacity: 0.9 }} animate={{ scale: 1.2, opacity: 0 }} transition={{ duration: 2.2, repeat: Infinity, delay: i * 1.1 }} />
      ))}
      <motion.div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-full" initial={{ y: -200 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}>
        <MapPin size={40} className="fill-primary text-ink" />
      </motion.div>
      {["Ariaria Market", "Aba Mall", "Brass Junction"].map((n, i) => (
        <motion.span key={n} className="absolute rounded-full bg-ink/90 px-2.5 py-1 text-[10px] font-semibold" style={{ left: ["12%", "56%", "20%"][i], top: ["22%", "60%", "70%"][i] }} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.8 + i * 0.25, type: "spring" }}>
          {n}
        </motion.span>
      ))}
      <motion.div initial={{ y: 120 }} animate={{ y: 0 }} transition={{ delay: 0.4, type: "spring", stiffness: 120, damping: 16 }} className="absolute inset-x-3 bottom-3 rounded-2xl bg-ink/95 p-4">
        <p className="text-[10px] uppercase tracking-wider text-white/40">Your location</p>
        <p className="text-sm font-bold">Umuamacha, Aba</p>
        <div className="mt-3 flex items-center justify-between text-[10px] text-white/50">
          <span>Search radius</span>
          <span className="text-primary">3 km</span>
        </div>
        <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-primary" initial={{ width: "10%" }} animate={{ width: "60%" }} transition={{ delay: 1, duration: 1.2, ease: "easeInOut" }} />
        </div>
      </motion.div>
    </div>
  );
}

const PHONE_ROUTE = "M 50 430 C 50 340, 200 360, 190 260 S 70 170, 120 80";
function RouteScreen() {
  return (
    <div className="relative h-full overflow-hidden bg-[#141414]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 260 520" aria-hidden>
        <path d="M0 120 L260 160 M0 300 L260 260 M80 0 L60 520 M200 0 L220 520" stroke="rgba(255,255,255,0.08)" strokeWidth="14" />
        <path d={PHONE_ROUTE} fill="none" stroke="rgba(255,225,1,0.2)" strokeWidth="12" strokeLinecap="round" />
        <motion.path d={PHONE_ROUTE} fill="none" stroke="#ffe101" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, ease: "easeInOut" }} />
        <circle cx="50" cy="430" r="8" fill="#ffe101" />
        <circle cx="120" cy="80" r="9" fill="#fff" />
        <g>
          <rect x="-11" y="-6" width="22" height="12" rx="4" fill="#ffe101" />
          <animateMotion dur="2s" fill="freeze" rotate="auto" path={PHONE_ROUTE} calcMode="spline" keyTimes="0;1" keySplines="0.42 0 0.58 1" />
        </g>
      </svg>
      <motion.div initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, type: "spring" }} className="absolute inset-x-3 top-12 rounded-2xl bg-ink/95 p-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full bg-primary" /> Ngwa Road
        </div>
        <div className="ml-[3px] h-3 border-l border-dashed border-white/30" />
        <div className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full bg-white" /> Ariaria Market
        </div>
      </motion.div>
      <motion.div initial={{ y: 100 }} animate={{ y: 0 }} transition={{ delay: 1.6, type: "spring", stiffness: 120, damping: 15 }} className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-primary p-4 text-ink">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Best route</p>
          <p className="font-display text-xl font-extrabold">12 min</p>
        </div>
        <span className="rounded-full bg-ink px-4 py-2 text-xs font-bold text-primary">Go</span>
      </motion.div>
    </div>
  );
}

const screens = [InstallScreen, AccountScreen, LocationScreen, RouteScreen];

export default function GettingStarted() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const Screen = screens[active];

  return (
    <section ref={ref} className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Eyebrow>Download App</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.95]">
          <SplitText text="Getting started with" /> <SplitText text="the Booki app." className="text-primary" delay={0.2} />
        </h2>
        <p className="mt-6 max-w-lg text-lg text-white/55">Start your ride hassle-free with the Booki app. Easy installation and a friendly interface.</p>

        <div className="relative mt-10 grid gap-10 md:grid-cols-[auto_1fr_1fr]">
          {/* progress rail */}
          <div className="relative hidden w-1 rounded-full bg-white/10 md:block">
            <motion.div className="absolute inset-x-0 top-0 origin-top rounded-full bg-primary" style={{ scaleY: progress, height: "100%" }} />
          </div>
          <div>
            {appSteps.map((_, i) => (
              <StepBlock key={i} i={i} onActive={setActive} />
            ))}
          </div>
          <div className="hidden md:block">
            <div className="sticky top-[12vh] flex h-[76vh] items-center justify-center [perspective:1400px]">
              <motion.div
                animate={{ rotateY: active % 2 ? -10 : 10, rotateX: 4 }}
                transition={{ type: "spring", stiffness: 60, damping: 14 }}
                className="relative h-[540px] w-[270px] rounded-[46px] border-[10px] border-[#1d1d1d] bg-ink shadow-[0_60px_120px_rgba(0,0,0,0.7),0_0_0_2px_rgba(255,255,255,0.06)]"
              >
                <div className="absolute left-1/2 top-2.5 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
                <div className="absolute -inset-10 -z-10 rounded-full bg-primary/20 blur-3xl" />
                <div className="relative h-full w-full overflow-hidden rounded-[36px]">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={active}
                      className="absolute inset-0"
                      initial={{ opacity: 0, y: 60, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -60, scale: 0.95 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Screen />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
