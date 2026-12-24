"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { ease } from "@/components/motion";

const labels: Record<string, string> = {
  "/": "Home",
  "/about": "About Us",
  "/services": "Services",
  "/contact": "Contact",
  "/blog": "Blog",
  "/terms": "Terms",
};

/**
 * Re-mounts on every navigation: a staggered yellow/black curtain sweeps up
 * and the new page eases in underneath it.
 */
function CurtainLabel() {
  const pathname = usePathname();
  return <>{labels[pathname] ?? (pathname.startsWith("/blog") ? "Insights" : "Booki")}</>;
}

export default function Template({ children }: { children: React.ReactNode }) {
  const cols = 5;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[80] flex">
        {Array.from({ length: cols }).map((_, i) => (
          <motion.div
            key={i}
            className={`h-full flex-1 ${i % 2 ? "bg-ink-2" : "bg-primary"}`}
            initial={{ y: "0%" }}
            animate={{ y: "-100%" }}
            transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.06 }}
          />
        ))}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.25, delay: 0.1 }}
        >
          <span className="rounded-full bg-ink px-6 py-3 font-display text-2xl font-extrabold text-primary">
            <Suspense fallback="Booki">
              <CurtainLabel />
            </Suspense>
          </span>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.35 }}
      >
        {children}
      </motion.div>
    </>
  );
}
