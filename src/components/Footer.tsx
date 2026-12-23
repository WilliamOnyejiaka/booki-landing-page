"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { ADDRESS, HOURS, PHONE, PHONE_TEL, socials, WHATSAPP } from "@/lib/content";
import { Magnetic } from "./motion";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-40%", "0%"]);
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["0.2em", "-0.04em"]);
  const dotX = useTransform(scrollYProgress, [0.3, 1], ["0%", "100%"]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/10 bg-ink-2 pt-24">
      <motion.div style={{ y }} className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image src="/images/logo.png" alt="Booki" width={425} height={112} className="h-10 w-auto" />
            <p className="mt-6 max-w-sm text-white/55">
              A team driven by innovation and convenience, committed to connecting people and places seamlessly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {socials.map((s) => (
                <Magnetic key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-ink">
                    {s.label}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold tracking-[0.3em] text-primary">EXPLORE</h4>
            <ul className="mt-6 space-y-3 text-white/70">
              {[
                ["Services", "/services"],
                ["About us", "/about"],
                ["Blog insights", "/blog"],
                ["Contact", "/contact"],
                ["FAQ", "/#faq"],
                ["Terms of Service", "/terms"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="group inline-flex items-center gap-2 transition-colors hover:text-primary">
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-4" />
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold tracking-[0.3em] text-primary">GET IN TOUCH</h4>
            <ul className="mt-6 space-y-4 text-white/70">
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 text-primary" />
                <a href={PHONE_TEL} className="hover:text-primary">{PHONE}</a>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 text-primary" /> {HOURS}
              </li>
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 text-primary" /> {ADDRESS}
              </li>
              <li>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-ink">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* giant wordmark */}
        <div className="relative mt-20 select-none">
          <motion.div
            style={{ letterSpacing }}
            className="text-center font-display text-[24vw] font-extrabold leading-[0.8] text-white/[0.06]"
          >
            booki
          </motion.div>
          <div className="absolute inset-x-[10%] top-1/2 h-px bg-white/10">
            <motion.div style={{ left: dotX }} className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_25px_#ffe101]" />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/40 md:flex-row">
          <span>© BookiRides. All rights reserved.</span>
          <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
        </div>
      </motion.div>
    </footer>
  );
}
