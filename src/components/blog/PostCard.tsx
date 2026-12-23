"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Post } from "@/lib/content";

export default function PostCard({ post, index = 0, large = false }: { post: Post; index?: number; large?: boolean }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.08 }}
      className="h-full"
    >
      <Link
        href={`/blog/${post.id}`}
        draggable={false}
        data-cursor
        className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 transition-colors duration-500 hover:border-primary/40 ${large ? "md:flex-row" : ""}`}
      >
        <div className={`relative overflow-hidden ${large ? "aspect-[16/10] md:aspect-auto md:w-3/5" : "aspect-[16/10]"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- remote Dev.to covers on many hosts */}
          <img src={post.img} alt="" draggable={false} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-2/80 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-ink">{post.category}</span>
          <span className="absolute right-4 top-4 flex h-11 w-11 scale-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:scale-100">
            <ArrowUpRight size={20} />
          </span>
        </div>
        <div className={`flex flex-1 flex-col p-6 ${large ? "md:justify-center md:p-10" : ""}`}>
          <div className="flex items-center gap-3 text-xs text-white/45">
            <span className="flex items-center gap-1">
              <Clock size={12} /> {post.readTime}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>{post.date}</span>
          </div>
          <h3 className={`mt-3 font-display font-bold leading-tight transition-colors group-hover:text-primary ${large ? "text-3xl md:text-4xl" : "line-clamp-2 text-xl"}`}>{post.title}</h3>
          <p className={`mt-3 text-white/55 ${large ? "text-lg" : "line-clamp-2 text-sm"}`}>{post.excerpt}</p>
          <div className="mt-auto flex items-center gap-2 pt-5 text-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-bold">{post.author.slice(0, 1)}</span>
            <span className="text-white/70">{post.author}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
