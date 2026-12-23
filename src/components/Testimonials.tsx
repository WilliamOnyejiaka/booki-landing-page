"use client";

import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Eyebrow, Reveal, SplitText } from "./motion";

function TCard({ t }: { t: (typeof testimonials)[number] }) {
  const initials = t.name
    .split(" ")
    .map((p) => p[0])
    .join("");
  return (
    <figure className="group mx-3 w-[340px] shrink-0 rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:bg-white/[0.06] md:w-[420px]">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-primary">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={16} fill="currentColor" />
          ))}
        </div>
        <Quote className="text-white/15 transition-colors group-hover:text-primary" size={34} />
      </div>
      <blockquote className="mt-5 whitespace-normal text-lg leading-relaxed text-white/80">“{t.text}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display font-bold text-ink">{initials}</span>
        <span>
          <span className="block font-semibold">{t.name}</span>
          <span className="block text-sm text-white/45">Booki rider, Aba</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const row = [...testimonials, ...testimonials];
  const row2 = [...testimonials.slice().reverse(), ...testimonials.slice().reverse()];
  return (
    <section id="reviews" className="relative overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 text-center md:px-8">
        <Reveal>
          <Eyebrow>Reviews</Eyebrow>
        </Reveal>
        <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.95]">
          <SplitText text="What our customers" /> <SplitText text="say." className="text-primary" delay={0.2} />
        </h2>
        <Reveal delay={0.15} className="mx-auto mt-6 max-w-xl text-lg text-white/55">
          From quick city rides to long-distance deliveries, our customers share one thing in common — they trust Booki to get it done.
        </Reveal>
      </div>
      <div className="relative mt-16 space-y-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-pause flex">
          <div className="marquee-track flex" style={{ ["--marquee-duration" as string]: "55s" }}>
            {row.map((t, i) => (
              <TCard key={i} t={t} />
            ))}
          </div>
        </div>
        <div className="marquee-pause flex">
          <div className="marquee-track reverse flex" style={{ ["--marquee-duration" as string]: "65s" }}>
            {row2.map((t, i) => (
              <TCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
