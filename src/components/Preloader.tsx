"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ease } from "./motion";
import { intro } from "@/lib/intro";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1700;
    let id = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) id = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
          intro.finish();
        }, 250);
    };
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1, ease }}
        >
          {/* Booki toggle: the dot slides across like the logo switching "on" */}
          <div className="relative flex items-center gap-1 font-display text-6xl font-extrabold text-white md:text-8xl">
            <motion.span initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease }}>
              b
            </motion.span>
            <motion.div
              className="relative h-[0.9em] w-[1.9em] rounded-full bg-primary"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease, delay: 0.15 }}
            >
              <motion.div
                className="absolute top-1/2 h-[0.62em] w-[0.62em] -translate-y-1/2 rounded-full bg-ink"
                initial={{ left: "0.14em" }}
                animate={{ left: "calc(100% - 0.76em)" }}
                transition={{ duration: 0.9, ease, delay: 0.7 }}
              />
            </motion.div>
            <motion.span initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease, delay: 0.1 }}>
              ki
            </motion.span>
          </div>
          <div className="mt-10 w-56 overflow-hidden rounded-full bg-white/10">
            <div className="h-1 bg-primary transition-[width] duration-75" style={{ width: `${count}%` }} />
          </div>
          <div className="mt-4 font-display text-sm tabular-nums tracking-[0.3em] text-white/50">
            {String(count).padStart(3, "0")} — MOVING ABA
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
