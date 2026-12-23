"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { cachedPosts, guideArticle, type Post } from "@/lib/content";
import { fromDevTo, useBlogPosts } from "@/lib/blog";
import { ease } from "../motion";
import PostCard from "./PostCard";

function GuideBody() {
  const g = guideArticle;
  return (
    <div className="space-y-10 text-lg leading-relaxed text-white/75">
      <section>
        <h2 className="font-display text-3xl font-bold text-white">Why 2025 is the perfect year to build a taxi app</h2>
        <p className="mt-4">{g.intro}</p>
      </section>
      <section>
        <h2 className="font-display text-3xl font-bold text-white">Key trends driving taxi app growth</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {g.trends.map(([t, d], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="font-display font-bold text-primary">{t}</p>
              <p className="mt-1 text-base text-white/60">{d}</p>
            </motion.div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-display text-3xl font-bold text-white">Core features of a successful taxi app</h2>
        <p className="mt-4">{g.core}</p>
        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          {["Passenger App", "Driver App", "Admin Panel"].map((c, i) => (
            <motion.div key={c} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring" }} className="rounded-2xl bg-primary p-4 font-display text-sm font-bold text-ink md:text-base">
              {c}
            </motion.div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-display text-3xl font-bold text-white">Advanced features trending in 2025</h2>
        <p className="mt-4">To stay competitive, modern taxi apps are incorporating next-gen functionalities:</p>
        <ul className="mt-5 space-y-2">
          {g.advanced.map((a) => (
            <li key={a} className="flex gap-3">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
              {a}
            </li>
          ))}
        </ul>
        <p className="mt-5">{g.closing}</p>
      </section>
      <section>
        <h2 className="font-display text-3xl font-bold text-white">Final thoughts</h2>
        <p className="mt-4">
          Mobility is becoming multi-service: rides, deliveries and seat reservations in one app. That&apos;s exactly what Booki is building for Aba and beyond.
        </p>
      </section>
    </div>
  );
}

export default function ArticleView() {
  const { id } = useParams<{ id: string }>();
  const { posts } = useBlogPosts();
  const local = cachedPosts.find((p) => p.id === id);
  const [remote, setRemote] = useState<Post | null>(null);
  const [failed, setFailed] = useState(false);
  const post = local ?? remote ?? posts.find((p) => p.id === id) ?? null;

  useEffect(() => {
    if (local || !/^\d+$/.test(id)) return;
    const ctrl = new AbortController();
    fetch(`https://dev.to/api/articles/${id}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("not found"))))
      .then((a) => setRemote(fromDevTo(a)))
      .catch((e: Error) => e.name !== "AbortError" && setFailed(true));
    return () => ctrl.abort();
  }, [id, local]);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const { scrollYProgress: top } = useScroll({ target: ref, offset: ["start start", "start -60%"] });
  const coverScale = useTransform(top, [0, 1], [1, 1.15]);
  const coverY = useTransform(top, [0, 1], ["0%", "20%"]);

  const next = posts.filter((p) => p.id !== id).slice(0, 3);

  if (!post && (failed || !/^\d+$/.test(id))) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
        <h1 className="font-display text-5xl font-extrabold">Article not found</h1>
        <Link href="/blog" className="mt-8 rounded-full bg-primary px-6 py-3 font-bold text-ink">
          Back to the blog
        </Link>
      </div>
    );
  }

  return (
    <article ref={ref} className="relative pt-32">
      <motion.div className="fixed left-0 right-0 top-0 z-[61] h-1 origin-left bg-primary" style={{ scaleX: bar }} />
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Link href="/blog" className="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-primary">
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> All insights
        </Link>
        {post ? (
          <>
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 block w-fit rounded-full bg-primary px-3 py-1 text-xs font-bold text-ink">
              {post.category}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease }} className="mt-5 font-display text-[clamp(2.3rem,5.5vw,4.5rem)] font-extrabold leading-[1]">
              {post.title}
            </motion.h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/55">
              <span className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-bold text-ink">{post.author.slice(0, 1)}</span>
                {post.author}
              </span>
              <span>{post.date}</span>
              <span className="flex items-center gap-1">
                <Clock size={14} /> {post.readTime}
              </span>
            </motion.div>
          </>
        ) : (
          <div className="mt-8 space-y-4">
            <div className="h-6 w-24 animate-pulse rounded-full bg-white/10" />
            <div className="h-14 w-full animate-pulse rounded-xl bg-white/10" />
            <div className="h-14 w-2/3 animate-pulse rounded-xl bg-white/10" />
          </div>
        )}
      </div>

      {post && (
        <motion.div initial={{ clipPath: "inset(10% 10% 10% 10% round 40px)", opacity: 0 }} animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }} transition={{ delay: 0.6, duration: 1.2, ease }} className="relative mx-auto mt-12 aspect-[16/8] max-w-6xl overflow-hidden px-5 md:px-8">
          <motion.div style={{ scale: coverScale, y: coverY }} className="absolute inset-0 overflow-hidden rounded-[32px]">
            {/* eslint-disable-next-line @next/next/no-img-element -- remote Dev.to covers */}
            <img src={post.img} alt="" className="h-full w-full object-cover" />
          </motion.div>
        </motion.div>
      )}

      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        {post && (
          <>
            <p className="font-display text-2xl leading-snug text-white">{post.excerpt}</p>
            <div className="mt-10">
              {post.local ? (
                <GuideBody />
              ) : post.url ? (
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Originally published on Dev.to</p>
                  <p className="mt-3 text-white/70">This article was published on Dev.to. Read the full content there:</p>
                  <a href={post.url} target="_blank" rel="noreferrer" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-ink">
                    Read full article on Dev.to <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              ) : (
                <p className="text-white/60">The full version of this article is coming soon.</p>
              )}
            </div>
          </>
        )}
      </div>

      {next.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
          <h2 className="font-display text-4xl font-extrabold">
            Read our <span className="text-primary">next article</span>
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {next.map((p, i) => (
              <PostCard key={p.id} post={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
