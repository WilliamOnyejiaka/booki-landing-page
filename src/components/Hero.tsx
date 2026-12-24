"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Check } from "lucide-react";
import { ease } from "./motion";
import { useIntroDone } from "@/lib/intro";
import type { ServiceKey } from "./booking/BookingWidget";
import HeroSearch from "./booking/HeroSearch";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** booking tab → the headline that talks about it */
const headlineFor: Record<ServiceKey, number> = { ride: 0, delivery: 2, ticket: 3 };

const slides = [
  {
    img: "/images/driver1.webp",
    title: "Ride.",
    text: "Top-rated, verified drivers near you — at your door in minutes.",
    points: ["Verified drivers", "Upfront fares", "Live trip sharing"],
  },
  {
    img: "/images/driver3.webp",
    title: "Deliver.",
    text: "Packages, documents and gifts, tracked from pickup to doorstep.",
    points: ["Same-day delivery", "Real-time tracking", "Proof of delivery"],
  },
  {
    img: "/images/driver2.webp",
    title: "Travel.",
    text: "Reserve intercity bus seats to cities across Nigeria in seconds.",
    points: ["Pick your seat", "Secure payment", "Instant e-ticket"],
  },
];

const headlines = [
  {
    lines: ["Your ride in 30 seconds.", "Not 30 minutes."],
    img: "/images/driver1.webp",
    dim: 0, // extra darkening so the copy stays readable on brighter photos
    alt: "Smiling Booki driver with a passenger",
    sub: "Tap, confirm, and watch your driver move toward you in real time, no haggling, no surprises, no waiting games.",
  },
  {
    lines: ["Your car earns.", "You decide when."],
    img: "/images/driver2.webp",
    dim: 0.15,
    alt: "Driver leaning out of his car window holding the keys",
    sub: "Set your own hours, keep more of what you earn, and get consistent trips through a platform that's actually on your side.",
  },
  {
    lines: ["Send it with someone", "travelling."],
    img: "/images/driver3.webp",
    dim: 0.3,
    alt: "Courier handing a parcel over at the door",
    sub: "Booki delivers your packages same-city or city-to-city, tracked from pickup to drop-off, every time.",
  },
  {
    lines: ["Book tickets from your bed.", "Skip the queue."],
    img: "/images/driver4.webp",
    dim: 0.45,
    alt: "Woman booking a trip on her phone from the sofa",
    sub: "Pick your seat, pay once, and show up ready, no motor park, no stress, no wasted morning.",
  },
] as const;
const ROTATE_MS = 4200;

/** Two-line headline that cycles every few seconds; each line rises out of a mask. */
function RotatingHeadline({ ready, i, prev, go }: { ready: boolean; i: number; prev: number | null; go: (n: number) => void }) {

  return (
    <div>
      <h1 className="grid font-display text-[clamp(2.1rem,9vw,3.1rem)] font-extrabold leading-[1] lg:text-[clamp(2.8rem,4.4vw,5.2rem)]">
        {headlines.map(({ lines }, k) => {
          const state = !ready ? "hidden" : k === i ? "show" : k === prev ? "exit" : "hidden";
          return (
            <span key={k} aria-hidden={k !== i} className={`[grid-area:1/1] ${k === i ? "" : "pointer-events-none"}`}>
              {lines.map((line, j) => (
                <span key={j} className="block overflow-hidden pb-[0.1em]">
                  <motion.span
                    className={`block ${j === 1 ? "text-primary" : ""}`}
                    initial="hidden"
                    animate={state}
                    variants={{
                      hidden: { y: "110%", visibility: "hidden", transition: { duration: 0 } },
                      show: { y: "0%", visibility: "visible", transition: { duration: 0.9, ease, delay: (k === 0 && prev === null ? 0.55 : 0.35) + j * 0.1 } },
                      exit: { y: "-110%", transitionEnd: { visibility: "hidden" }, transition: { duration: 0.55, ease: [0.7, 0, 0.84, 0], delay: j * 0.06 } },
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </span>
          );
        })}
      </h1>
      <div className="mt-6 grid max-w-xl">
        {headlines.map(({ sub }, k) => (
          <motion.p
            key={k}
            aria-hidden={k !== i}
            className="text-base leading-relaxed text-white/80 [grid-area:1/1] sm:text-lg"
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={
              ready && k === i
                ? { opacity: 1, y: 0, filter: "blur(0px)", visibility: "visible" }
                : { opacity: 0, y: k === prev ? -10 : 14, filter: "blur(6px)", transitionEnd: { visibility: "hidden" } }
            }
            transition={{ duration: 0.7, ease, delay: ready && k === i ? (prev === null ? 1 : 0.5) : 0 }}
          >
            {sub}
          </motion.p>
        ))}
      </div>
      {/* progress: which headline is showing, click to jump */}
      <div className="mt-7 flex gap-2">
        {headlines.map((_, k) => (
          <button key={k} type="button" aria-label={`Show headline ${k + 1}`} onClick={() => go(k)} className="h-1 w-10 overflow-hidden rounded-full bg-white/20">
            {k === i && ready && (
              <motion.span
                key={`${i}-${k}`}
                className="block h-full origin-left rounded-full bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: ROTATE_MS / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const ready = useIntroDone();
  const root = useRef<HTMLElement>(null);
  const [service, setService] = useState<ServiceKey>("ride");

  // which headline (and photo) is showing; advances every ROTATE_MS, restarting after a manual jump
  const [hi, setHi] = useState(0);
  const [prevHi, setPrevHi] = useState<number | null>(null);
  const go = (n: number) => {
    if (n === hi) return;
    setPrevHi(hi);
    setHi(n);
  };
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => {
      setPrevHi(hi);
      setHi((hi + 1) % headlines.length);
    }, ROTATE_MS);
    return () => clearTimeout(t);
  }, [ready, hi]);
  const pickService = (s: ServiceKey) => {
    setService(s);
    go(headlineFor[s]);
  };

  // the headline + sub-line vanish the moment the page scrolls, and return only at the very top
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // mouse parallax on the photo (Motion springs)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const px = useTransform(sx, (v) => v * -22);
  const py = useTransform(sy, (v) => v * -16);

  // scroll story (GSAP ScrollTrigger, scrubbed over the tall section while the stage is sticky)
  useGSAP(
    () => {
      // hard guarantee: once we're into the scroll story, the intro copy and form stay hidden,
      // whatever state the scrubbed tweens are in (e.g. after a hot reload or refresh)
      ScrollTrigger.create({
        trigger: root.current,
        start: "top+=400 top",
        end: "bottom top",
        toggleClass: { targets: root.current, className: "intro-gone" },
      });

      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 1024px)", mob: "(max-width: 1023px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { desk, reduce } = ctx.conditions as { desk: boolean; reduce: boolean };
        if (reduce) return;
        const card = desk ? "inset(14% 28% 14% 28% round 32px)" : "inset(17% 5% 37% 5% round 24px)";
        const full = "inset(0% 0% 0% 0% round 0px)";
        const hidden = "inset(100% 0% 0% 0% round 0px)";

        gsap.set(".h-panel-line", { y: 0, yPercent: 115 });
        gsap.set([".h-slide-2", ".h-slide-3", ".h-slide-4"], { clipPath: hidden });
        gsap.set(".h-final-line", { y: 0, yPercent: 115 });

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.9 },
        });

        // 1 · the intro splits apart, the photo becomes a card
        tl.to(".h-ui", { y: 80, autoAlpha: 0, duration: 1.3, stagger: 0.12 }, 0)
          .fromTo(".h-frame", { clipPath: full }, { clipPath: card, duration: 2.2 }, 0)
          .to(".h-shade", { opacity: 0, duration: 2 }, 0)
          .to(".h-intro-img", { autoAlpha: 0, duration: 0.8 }, 0.9)
          .fromTo(".h-bgword", { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 2.2 }, 0.4)
          .fromTo(".h-hud", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 1.4)
          .fromTo(".h-progress", { scaleX: 0 }, { scaleX: 1 / 3, duration: 1 }, 1.4)
          .to(".h-panel-1 .h-panel-line", { yPercent: 0, stagger: 0.08, duration: 1.1, ease: "power3.out" }, 1.4);

        // 2 · slides wipe up through the card, copy swaps alongside
        [2, 3].forEach((n, i) => {
          const at = 3.6 + i * 2.4;
          tl.to(`.h-panel-${n - 1} .h-panel-line`, { yPercent: -115, stagger: 0.05, duration: 0.9, ease: "power3.in" }, at)
            .to(`.h-slide-${n}`, { clipPath: full, duration: 1.6 }, at)
            .fromTo(`.h-slide-${n} img`, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: "power2.out" }, at)
            .to(`.h-slide-${n - 1} img`, { scale: 0.92, duration: 1.6 }, at)
            .to(`.h-panel-${n} .h-panel-line`, { yPercent: 0, stagger: 0.08, duration: 1.1, ease: "power3.out" }, at + 0.8)
            .to(".h-count", { yPercent: (-100 / 3) * (n - 1), duration: 1 }, at + 0.4)
            .to(".h-progress", { scaleX: n / 3, duration: 1.2 }, at + 0.4)
            .to(".h-bgword", { xPercent: -10 * (n - 1), duration: 2 }, at);
        });

        // 3 · the card opens back to a full-screen photo with the closing line
        tl.to(".h-panel-3 .h-panel-line", { yPercent: -115, stagger: 0.05, duration: 0.9, ease: "power3.in" }, 8.6)
          .to([".h-hud", ".h-bgword"], { autoAlpha: 0, duration: 0.8 }, 8.6)
          .to(".h-slide-4", { clipPath: full, duration: 1.4 }, 8.8)
          .to(".h-frame", { clipPath: full, duration: 1.8 }, 8.9)
          .fromTo(".h-slide-4 img", { scale: 1.4 }, { scale: 1.05, duration: 2.2, ease: "power2.out" }, 8.8)
          .to(".h-final-shade", { opacity: 1, duration: 1.2 }, 9.6)
          .to(".h-final-line", { yPercent: 0, stagger: 0.12, duration: 1.2, ease: "power3.out" }, 9.9)
          .to({}, { duration: 1.2 });
      });
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="relative h-[480vh] bg-ink">
      <div
        className="sticky top-0 h-[100svh] overflow-hidden"
        onMouseMove={(e) => {
          mx.set(e.clientX / window.innerWidth - 0.5);
          my.set(e.clientY / window.innerHeight - 0.5);
        }}
      >
        {/* giant outlined word behind the card */}
        <div className="h-bgword pointer-events-none invisible absolute inset-0 flex items-center whitespace-nowrap pl-[6vw] font-display text-[34vw] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,225,1,0.18)]">
          BOOKI · BOOKI
        </div>

        {/* ---------- photo frame (clip-path driven by GSAP) ---------- */}
        <motion.div
          className="absolute inset-0"
          initial={{ clipPath: "inset(48% 0% 48% 0%)" }}
          animate={ready ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
          transition={{ duration: 1.5, ease }}
        >
          <div className="h-frame absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute inset-[-3%]"
              style={{ x: px, y: py }}
              initial={{ scale: 1.35 }}
              animate={ready ? { scale: 1 } : {}}
              transition={{ duration: 2.2, ease }}
            >
              {slides.map((s, i) => (
                <div key={s.title} className={`h-slide-${i + 1} absolute inset-0 overflow-hidden`}>
                  <Image src={s.img} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
                </div>
              ))}
              <div className="h-slide-4 absolute inset-0 overflow-hidden">
                <Image src="/images/driver4.webp" alt="" fill sizes="100vw" className="object-cover" />
              </div>
              {/* intro photo changes with the headline: the new one wipes in over the old, with a slow push-in */}
              <div className="h-intro-img absolute inset-0">
                {headlines.map((h, k) => {
                  const state = k === hi ? "show" : k === prevHi ? "under" : "off";
                  return (
                    <motion.div
                      key={h.img}
                      className="absolute inset-0 overflow-hidden"
                      initial={false}
                      animate={state}
                      variants={{
                        show: { clipPath: "inset(0% 0% 0% 0%)", zIndex: 2, transition: { duration: 1.1, ease } },
                        under: { clipPath: "inset(0% 0% 0% 0%)", zIndex: 1, transition: { duration: 0 } },
                        off: { clipPath: "inset(0% 0% 0% 100%)", zIndex: 0, transition: { duration: 0 } },
                      }}
                    >
                      <motion.div
                        className="absolute inset-0"
                        initial={false}
                        animate={{ scale: k === hi ? 1 : 1.12 }}
                        transition={{ duration: k === hi ? ROTATE_MS / 1000 + 1.5 : 0, ease: "easeOut" }}
                      >
                        <Image src={h.img} alt={k === hi ? h.alt : ""} fill priority={k === 0} sizes="100vw" className="object-cover" />
                      </motion.div>
                      {h.dim > 0 && <div className="absolute inset-0 bg-ink" style={{ opacity: h.dim }} />}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* readability shades */}
            <div className="h-shade pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.88)_0%,rgba(10,10,10,0.55)_45%,rgba(10,10,10,0.15)_75%),linear-gradient(0deg,rgba(10,10,10,0.85)_0%,transparent_45%),linear-gradient(180deg,rgba(10,10,10,0.6)_0%,transparent_25%)]" />
            <div className="h-shade pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.55)_0%,rgba(10,10,10,0.35)_55%,transparent_75%)] lg:hidden" />
            <div className="h-final-shade pointer-events-none absolute inset-0 bg-ink/55 opacity-0" />
          </div>
        </motion.div>

        <div className="grain pointer-events-none absolute inset-0" />

        {/* ---------- intro copy ---------- */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col px-5 pb-6 pt-32 md:px-10 lg:pb-12 lg:pt-40">
          <div
            className={`h-copy max-w-[54rem] transition-[opacity,translate,visibility] duration-300 ease-out ${
              scrolled ? "invisible -translate-y-6 opacity-0" : "visible opacity-100"
            }`}
          >
            <RotatingHeadline ready={ready} i={hi} prev={prevHi} go={go} />
          </div>

          <div className="mt-auto flex items-end justify-between gap-8">
            <div className="h-ui w-full lg:max-w-[940px]">
              <motion.div initial={{ opacity: 0, y: 50 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.1, ease, delay: 0.9 }}>
                <HeroSearch service={service} onService={pickService} />
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="h-ui mb-4 hidden shrink-0 flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60 xl:flex"
            >
              <motion.span
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={16} />
              </motion.span>
              Scroll
            </motion.div>
          </div>
        </div>

        {/* ---------- scroll story: service copy beside the card ---------- */}
        <div className="pointer-events-none absolute inset-0 z-10">
          {slides.map((s, i) => (
            <div
              key={s.title}
              className={`h-panel-${i + 1} absolute inset-x-5 bottom-[6%] lg:inset-x-auto lg:bottom-auto lg:left-[4vw] lg:top-1/2 lg:w-[21vw] lg:-translate-y-1/2`}
            >
              <span className="block overflow-hidden">
                <span className="h-panel-line block text-xs font-semibold uppercase tracking-[0.3em] text-primary" style={{ transform: "translateY(115%)" }}>0{i + 1} — Service</span>
              </span>
              <span className="mt-3 block overflow-hidden pb-[0.06em]">
                <span className="h-panel-line block font-display text-[clamp(3rem,13vw,4.5rem)] font-extrabold leading-[0.9] lg:text-[clamp(3rem,5.4vw,6.5rem)]" style={{ transform: "translateY(115%)" }}>
                  {s.title}
                </span>
              </span>
              <span className="mt-4 block overflow-hidden">
                <span className="h-panel-line block max-w-xs text-base leading-relaxed text-white/65" style={{ transform: "translateY(115%)" }}>{s.text}</span>
              </span>
              <ul className="mt-5 hidden space-y-2 lg:block">
                {s.points.map((p) => (
                  <li key={p} className="overflow-hidden">
                    <span className="h-panel-line flex items-center gap-2 text-sm text-white/80" style={{ transform: "translateY(115%)" }}>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-ink">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* counter + progress, right of the card */}
          <div className="h-hud invisible absolute right-5 top-[6%] text-right lg:right-[4vw] lg:top-1/2 lg:-translate-y-1/2">
            <div className="flex items-baseline justify-end gap-2 font-display font-extrabold">
              <span className="block h-[1em] overflow-hidden text-5xl leading-none text-primary lg:text-7xl">
                <span className="h-count block">
                  <span className="block h-[1em]">01</span>
                  <span className="block h-[1em]">02</span>
                  <span className="block h-[1em]">03</span>
                </span>
              </span>
              <span className="text-xl text-white/40">/ 03</span>
            </div>
            <div className="ml-auto mt-4 h-[3px] w-28 overflow-hidden rounded-full bg-white/15 lg:w-40">
              <div className="h-progress h-full origin-left rounded-full bg-primary" style={{ transform: "scaleX(0)" }} />
            </div>
            <p className="mt-4 hidden text-xs uppercase tracking-[0.3em] text-white/45 lg:block">One app</p>
          </div>

          {/* closing line on the full-screen photo */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="h-final-line block font-display text-[clamp(3rem,10vw,10rem)] font-extrabold leading-[0.9]" style={{ transform: "translateY(115%)" }}>One app.</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="h-final-line block font-display text-[clamp(3rem,10vw,10rem)] font-extrabold leading-[0.9] text-primary" style={{ transform: "translateY(115%)" }}>
                Every journey.
              </span>
            </span>
            <span className="mt-6 block overflow-hidden">
              <span className="h-final-line block text-sm font-semibold uppercase tracking-[0.35em] text-white/75" style={{ transform: "translateY(115%)" }}>Ride · Deliver · Travel</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
