"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { X } from "lucide-react";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ease } from "../motion";

const ROUTE = "M 40 170 C 120 170, 110 60, 200 70 S 300 150, 360 40";

export default function RouteModal({
  open,
  onClose,
  from,
  to,
  service,
}: {
  open: boolean;
  onClose: () => void;
  from: string;
  to: string;
  service: string;
}) {
  // Portal to <body> so the fixed overlay isn't trapped by animated (transformed) ancestors
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Route preview"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 60, scale: 0.92, rotateX: 18 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.6, ease }}
            className="relative w-full max-w-lg overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 p-6 shadow-2xl md:p-8"
          >
            <button onClick={onClose} aria-label="Close" className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary hover:text-ink">
              <X size={18} />
            </button>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Route preview · {service}</span>

            {/* animated route */}
            <div className="relative mt-5 overflow-hidden rounded-2xl bg-ink [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:28px_28px]">
              <svg viewBox="0 0 400 210" className="w-full">
                <path d={ROUTE} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" strokeLinecap="round" />
                <motion.path
                  d={ROUTE}
                  fill="none"
                  stroke="#ffe101"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="1 0"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.8, ease: "easeInOut", delay: 0.3 }}
                />
                <motion.circle cx="40" cy="170" r="9" fill="#ffe101" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} />
                <circle cx="40" cy="170" r="4" fill="#0a0a0a" />
                {/* car riding the path */}
                <g opacity="0">
                  <set attributeName="opacity" to="1" begin="0.3s" fill="freeze" />
                  <rect x="-14" y="-8" width="28" height="16" rx="5" fill="#ffe101" style={{ filter: "drop-shadow(0 0 6px #ffe101)" }} />
                  <rect x="2" y="-5" width="7" height="10" rx="2" fill="#0a0a0a" opacity="0.8" />
                  <animateMotion dur="1.8s" begin="0.3s" fill="freeze" rotate="auto" path={ROUTE} calcMode="spline" keyTimes="0;1" keySplines="0.42 0 0.58 1" />
                </g>
                <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2, type: "spring", stiffness: 260, damping: 14 }} style={{ transformOrigin: "360px 40px" }}>
                  <circle cx="360" cy="40" r="16" fill="#ffe101" opacity="0.25" />
                  <circle cx="360" cy="40" r="9" fill="#fff" />
                </motion.g>
              </svg>
            </div>

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                <span className="text-white/80">{from}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-white" />
                <span className="text-white/80">{to}</span>
              </div>
            </div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-6 rounded-2xl bg-primary p-5 text-ink">
              <p className="font-display text-xl font-extrabold">Booki is opening in Aba soon.</p>
              <p className="mt-1 text-sm text-ink/70">Join the waitlist and we&apos;ll unlock your account first — early users get 3 free rides + free parcel delivery.</p>
              <Link href="/#waitlist" onClick={onClose} className="mt-4 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-primary transition-transform hover:scale-105">
                Join the waitlist →
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
