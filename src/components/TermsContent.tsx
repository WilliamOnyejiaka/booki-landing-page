"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { terms } from "@/lib/content";

function Section({ i, onActive }: { i: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -50% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  const t = terms[i];
  return (
    <motion.section
      ref={ref}
      id={`term-${i + 1}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 border-b border-white/10 py-10"
    >
      <h2 className="font-display text-2xl font-bold md:text-3xl">{t.title}</h2>
      <div className="mt-4 space-y-3 leading-relaxed text-white/65">
        {t.body.map((b) => (
          <p key={b}>{b}</p>
        ))}
        {t.list && (
          <ul className="space-y-2 pt-1">
            {t.list.map((l) => (
              <li key={l} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {l}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.section>
  );
}

export default function TermsContent() {
  const [active, setActive] = useState(0);
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-[260px_1fr]">
      <nav className="hidden lg:block" aria-label="Sections">
        <div className="sticky top-28 space-y-1">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-primary">On this page</p>
          {terms.map((t, i) => (
            <a key={t.title} href={`#term-${i + 1}`} className={`relative block rounded-xl px-4 py-2 text-sm transition-colors ${active === i ? "text-ink" : "text-white/50 hover:text-white"}`}>
              {active === i && <motion.span layoutId="toc" className="absolute inset-0 rounded-xl bg-primary" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
              <span className="relative">{t.title}</span>
            </a>
          ))}
        </div>
      </nav>
      <div>
        <p className="text-lg leading-relaxed text-white/70">
          Welcome to Booki! These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of our mobile application, website, and related services (collectively, the &ldquo;Service&rdquo;). By accessing or using the Service, you agree to be bound by these Terms. If you do not agree to these Terms, you may not use the Service.
        </p>
        {terms.map((_, i) => (
          <Section key={i} i={i} onActive={setActive} />
        ))}
      </div>
    </div>
  );
}
