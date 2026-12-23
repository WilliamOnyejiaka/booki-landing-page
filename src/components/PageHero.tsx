"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ease, SplitText } from "./motion";

/** Header for inner pages: masked title reveal over a parallax photo that shrinks into a card on scroll. */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  sub,
  image,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  sub: string;
  image: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(0% 0% 0% 0% round 0px)", "inset(8% 6% 8% 6% round 48px)"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[92svh] min-h-[620px]">
      <motion.div style={{ clipPath: clip }} className="absolute inset-0 overflow-hidden">
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
          <Image src={image} alt="" fill priority className="object-cover" sizes="100vw" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/50 to-ink" />
        <div className="grain absolute inset-0" />
      </motion.div>

      <motion.div style={{ y: textY, opacity: fade }} className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-20 md:px-8">
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease }}
          className="mb-6 flex items-center gap-2 text-sm text-white/50"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="h-1 w-1 rounded-full bg-primary" />
          <span className="text-white">{eyebrow}</span>
        </motion.nav>
        <h1 className="max-w-5xl font-display text-[clamp(3rem,9vw,8rem)] font-extrabold leading-[0.9]">
          <SplitText text={title} animateNow delay={0.55} className="block" />
          <SplitText text={highlight} animateNow delay={0.75} className="block text-primary" />
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease }}
          className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-xl text-lg text-white/70">{sub}</p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="hidden h-14 w-9 items-start justify-center rounded-full border-2 border-white/30 p-2 md:flex"
            aria-hidden
          >
            <span className="h-2.5 w-1 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
