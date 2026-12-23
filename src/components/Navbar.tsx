"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { navLinks as links, PHONE, PHONE_TEL, WHATSAPP } from "@/lib/content";
import { useIntroDone } from "@/lib/intro";
import { useState } from "react";
import { ease, Magnetic } from "./motion";


export default function Navbar() {
  const ready = useIntroDone();
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 300 && !open);
    setScrolled(v > 40);
  });

  return (
    <>
      <motion.div className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-primary" style={{ scaleX: progress }} />
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-5 md:pt-4"
        initial={{ y: -120 }}
        animate={{ y: !ready ? -120 : hidden ? -120 : 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <nav
          className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-5 ${
            scrolled || open ? "border border-white/10 bg-ink/80 shadow-2xl shadow-black/40 backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <Link href="/" aria-label="Booki home" className="relative z-10">
            <Image src="/images/logo.png" alt="Booki" width={425} height={112} className="h-7 w-auto md:h-8" priority />
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`group relative block overflow-hidden rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-white ${
                    (pathname === l.href || (l.href !== "/" && !l.href.includes("#") && pathname.startsWith(l.href))) ? "text-primary" : "text-white/75"
                  }`}
                >
                  <span className="relative block transition-transform duration-300 group-hover:-translate-y-[130%]">{l.label}</span>
                  <span className="absolute inset-x-4 top-2 block translate-y-[130%] text-primary transition-transform duration-300 group-hover:translate-y-0">
                    {l.label}
                  </span>
                  {(pathname === l.href || (!l.href.includes("#") && pathname.startsWith(l.href))) && (
                    <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
            <Magnetic>
              <Link
                href="/#waitlist"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-ink"
              >
                <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Join Waitlist</span>
                <span className="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>
            </div>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative z-10 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full bg-white/10 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <motion.span className="block h-0.5 w-5 bg-white" animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
              <motion.span className="block h-0.5 w-5 bg-white" animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-primary px-6 pb-8 pt-28 text-ink lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 48px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 48px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 48px) 44px)" }}
            transition={{ duration: 0.8, ease }}
          >
            <ul className="space-y-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease }}
                >
                  <Link onClick={() => setOpen(false)} href={l.href} className="group flex items-center justify-between border-b border-ink/10 py-3 font-display text-[clamp(2rem,10vw,3rem)] font-extrabold leading-tight">
                    {l.label}
                    <ArrowRight size={26} className="opacity-30 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                  </Link>
                </motion.li>
              ))}
            </ul>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6, ease }} className="mt-auto pt-8">
              <Link
                href="/#waitlist"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-between rounded-2xl bg-ink px-6 py-5 text-lg font-bold text-primary"
              >
                <span>
                  Join the Waitlist
                  <span className="block text-xs font-medium text-white/60">Early users get 3 free rides</span>
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-ink">
                  <ArrowRight size={20} />
                </span>
              </Link>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm font-semibold">
                <a href={PHONE_TEL} className="flex items-center justify-center gap-2 rounded-2xl border border-ink/15 py-3.5">
                  <Phone size={16} /> Call us
                </a>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-2xl border border-ink/15 py-3.5">
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
              <p className="mt-4 text-center text-xs text-ink/55">{PHONE}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
