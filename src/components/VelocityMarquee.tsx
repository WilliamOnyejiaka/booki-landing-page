"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

function Row({ items, baseVelocity, dark }: { items: string[]; baseVelocity: number; dark: boolean }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    base.set(base.get() + move);
  });

  const content = [...items, ...items];
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex shrink-0" style={{ x }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {content.map((t, i) => (
              <span key={i} className="flex items-center font-display text-5xl font-extrabold uppercase md:text-7xl">
                <span className={i % 2 ? (dark ? "text-outline-ink" : "text-outline") : ""}>{t}</span>
                <span className={`mx-6 inline-block h-5 w-10 rounded-full md:mx-10 ${dark ? "bg-ink" : "bg-primary"}`} />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function VelocityMarquee() {
  return (
    <section aria-hidden className="relative z-10 -my-10 py-16">
      <div className="-rotate-2 bg-primary py-5 text-ink shadow-[0_20px_60px_rgba(255,225,1,0.25)]">
        <Row items={["Ride-Hailing", "Logistics", "Seat Reservation", "Aba & Beyond"]} baseVelocity={-3} dark />
      </div>
      <div className="mt-[-12px] rotate-1 border-y border-white/10 bg-ink py-4 text-white">
        <Row items={["Verified Drivers", "Live Tracking", "Secure Payments", "24/7 Support"]} baseVelocity={2.5} dark={false} />
      </div>
    </section>
  );
}
