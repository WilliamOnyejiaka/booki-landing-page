"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useBlogPosts } from "@/lib/blog";
import { Reveal } from "../motion";
import PostCard from "./PostCard";

export default function BlogIndex() {
  const { posts, loading, cached } = useBlogPosts();
  const [cat, setCat] = useState("All");
  const [featured, ...rest] = posts;
  const cats = useMemo(() => ["All", ...Array.from(new Set(rest.map((p) => p.category))).slice(0, 7)], [rest]);
  const list = cat === "All" ? rest : rest.filter((p) => p.category === cat);

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold tracking-[0.3em] text-primary">FEATURED</h2>
          {cached && <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/50">Showing cached posts</span>}
        </div>
        <div className="mt-6">{featured && <PostCard post={featured} large />}</div>

        <div className="mt-24 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold md:text-5xl">
              Recent <span className="text-primary">Blog Posts</span>
            </h2>
          </Reveal>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? "text-ink" : "text-white/60 hover:text-white"}`}>
                {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-[28px] border border-white/10 bg-ink-2">
                  <div className="aspect-[16/10] animate-pulse bg-white/5" />
                  <div className="space-y-3 p-6">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-white/10" />
                    <div className="h-5 w-full animate-pulse rounded bg-white/10" />
                    <div className="h-5 w-2/3 animate-pulse rounded bg-white/10" />
                  </div>
                </div>
              ))
            : (
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => (
                  <PostCard key={p.id} post={p} index={i} />
                ))}
              </AnimatePresence>
            )}
        </motion.div>
      </div>
    </section>
  );
}
