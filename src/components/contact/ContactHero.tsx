"use client";

import { motion } from "motion/react";
import { useSyncExternalStore } from "react";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { ADDRESS, HOURS, PHONE, PHONE_TEL, WHATSAPP } from "@/lib/content";
import { ease } from "../motion";
import { useIntroDone } from "@/lib/intro";

/* ---------- "open now" from Lagos time (Mon–Fri, 9am–5pm) ---------- */
function lagosNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", weekday: "short", hour: "numeric", hour12: false }).formatToParts(new Date());
  const day = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  return { day, hour };
}
function officeState() {
  const { day, hour } = lagosNow();
  const weekday = !["Sat", "Sun"].includes(day);
  if (weekday && hour >= 9 && hour < 17) return "open";
  if (weekday && hour < 9) return "later-today";
  return day === "Fri" || day === "Sat" || day === "Sun" ? "monday" : "tomorrow";
}
const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 60_000);
  return () => clearInterval(t);
};
const useOfficeState = () => useSyncExternalStore(subscribe, officeState, () => null);

const tiles = [
  {
    icon: Phone,
    label: "Call us",
    value: PHONE,
    note: HOURS,
    href: PHONE_TEL,
    tone: "dark",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with the team",
    note: "Send a message any time",
    href: WHATSAPP,
    tone: "yellow",
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: ADDRESS,
    note: "See it on the map",
    href: "#map",
    tone: "dark",
  },
] as const;

export default function ContactHero() {
  const ready = useIntroDone();
  const state = useOfficeState();
  const status =
    state === "open"
      ? { text: "We're open now", dot: "bg-green-400" }
      : state === "later-today"
        ? { text: "Closed · opens today at 9am", dot: "bg-amber-400" }
        : state === "tomorrow"
          ? { text: "Closed · opens tomorrow at 9am", dot: "bg-amber-400" }
          : state === "monday"
            ? { text: "Closed · opens Monday at 9am", dot: "bg-amber-400" }
            : null;

  const show = (d: number) => ({ initial: { opacity: 0, y: 30 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.9, ease, delay: d } });

  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
      {/* background: soft yellow glow + grid */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/15 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <motion.div {...show(0.05)} className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-white/70">Contact</span>
          <span className="flex min-h-[30px] items-center gap-2 rounded-full bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-white/80">
            {status ? (
              <>
                <span className={`h-2 w-2 rounded-full ${status.dot} ${state === "open" ? "animate-pulse" : ""}`} /> {status.text}
              </>
            ) : (
              <span className="text-white/40">Checking office hours…</span>
            )}
          </span>
        </motion.div>

        <h1 className="mt-7 max-w-5xl font-display text-[clamp(2.6rem,8vw,7rem)] font-extrabold leading-[0.92]">
          {["We'd love to", "hear from you."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === 1 ? "text-primary" : ""}`}
                initial={{ y: "110%" }}
                animate={ready ? { y: "0%" } : {}}
                transition={{ duration: 1.1, ease, delay: 0.15 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p {...show(0.45)} className="mt-6 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
          Questions about a ride, a delivery or a seat? Want to drive with Booki? Reach a real person on the team — however suits you.
        </motion.p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {tiles.map((t, i) => {
            const yellow = t.tone === "yellow";
            return (
              <motion.a
                key={t.label}
                href={t.href}
                target={t.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                {...show(0.55 + i * 0.1)}
                whileHover={{ y: -6 }}
                className={`group relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[28px] border p-6 transition-colors md:min-h-[240px] md:p-7 ${
                  yellow ? "border-transparent bg-primary text-ink" : "border-white/10 bg-white/[0.03] hover:border-primary/40"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-12 ${
                      yellow ? "bg-ink text-primary" : "bg-primary/10 text-primary"
                    }`}
                  >
                    <t.icon size={24} />
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 group-hover:rotate-45 ${
                      yellow ? "border-ink/20" : "border-white/15 group-hover:border-primary group-hover:bg-primary group-hover:text-ink"
                    }`}
                  >
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="mt-8">
                  <span className={`block text-xs font-bold uppercase tracking-[0.2em] ${yellow ? "text-ink/60" : "text-white/45"}`}>{t.label}</span>
                  <span className="mt-2 block font-display text-xl font-extrabold leading-tight md:text-2xl">{t.value}</span>
                  <span className={`mt-2 block text-sm ${yellow ? "text-ink/70" : "text-white/50"}`}>{t.note}</span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
