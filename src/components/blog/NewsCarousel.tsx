"use client";

import { animate, motion, useMotionValue } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useBlogPosts } from "@/lib/blog";
import { Eyebrow, Reveal, SplitText } from "../motion";
import PostCard from "./PostCard";

/** "Insight News" — a draggable strip of the latest posts with prev/next controls. */
export default function NewsCarousel() {
  const { posts, cached } = useBlogPosts();
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [max, setMax] = useState(0);
  const list = posts.slice(0, 8);

  useEffect(() => {
    const measure = () => {
      if (track.current && viewport.current) setMax(Math.max(0, track.current.scrollWidth - viewport.current.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [list.length]);

  const step = (dir: 1 | -1) => {
    const card = track.current?.firstElementChild as HTMLElement | null;
    const w = (card?.offsetWidth ?? 380) + 24;
    animate(x, Math.min(0, Math.max(-max, x.get() - dir * w)), { type: "spring", stiffness: 200, damping: 30 });
  };

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Eyebrow>Insight News</Eyebrow>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[0.95]">
              <SplitText text="Fresh from" /> <SplitText text="the blog." className="text-primary" delay={0.15} />
            </h2>
            {cached && <p className="mt-3 text-xs text-white/40">Showing cached posts</p>}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => step(-1)} aria-label="Previous news" className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-primary hover:bg-primary hover:text-ink">
              <ArrowLeft size={20} />
            </button>
            <button onClick={() => step(1)} aria-label="Next news" className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-primary hover:bg-primary hover:text-ink">
              <ArrowRight size={20} />
            </button>
            <Link href="/blog" className="ml-2 rounded-full bg-primary px-6 py-4 text-sm font-bold text-ink transition-transform hover:scale-105">
              All insights
            </Link>
          </div>
        </div>
      </div>
      <div ref={viewport} className="mx-auto mt-12 max-w-7xl px-5 md:px-8">
        <motion.div
          ref={track}
          drag="x"
          dragConstraints={{ left: -max, right: 0 }}
          dragElastic={0.12}
          style={{ x }}
          className="flex cursor-grab gap-6 active:cursor-grabbing"
        >
          {list.map((p, i) => (
            <div key={p.id} className="w-[82vw] shrink-0 sm:w-[380px]">
              <PostCard post={p} index={i} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
