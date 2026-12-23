"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { lgas } from "@/lib/content";
import { ease, Magnetic } from "./motion";

const WAITLIST_URL = process.env.NEXT_PUBLIC_WAITLIST_URL ?? "https://ride-hailing-backend-k3ze.onrender.com/api/v1/waitlist/";

type WaitlistReply = { error: boolean; message?: string; data?: { alreadyRegistered?: boolean } };

export default function Waitlist() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["circle(8% at 50% 60%)", "circle(150% at 50% 60%)"]);
  const { scrollYProgress: p2 } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const wheelRot = useTransform(p2, [0, 1], [-90, 200]);
  const boxY = useTransform(p2, [0, 1], [200, -200]);

  const [email, setEmail] = useState("");
  const [lga, setLga] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);
  const [already, setAlready] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address.");
    if (!lga) return setError("Pick your LGA so we know where to unlock you first.");
    setError("");
    setLoading(true);
    // the server sleeps when idle and can take up to a minute to wake
    const slowTimer = setTimeout(() => setSlow(true), 5000);
    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), 75000);
    try {
      const res = await fetch(WAITLIST_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), lga, city: "Aba", state: "Abia State" }),
        signal: ctrl.signal,
      });
      const reply = (await res.json().catch(() => ({ error: true }))) as WaitlistReply;
      if (!res.ok || reply.error) {
        setError(reply.message || "Something went wrong. Please try again.");
        return;
      }
      setAlready(Boolean(reply.data?.alreadyRegistered));
      setDone(true);
    } catch (err) {
      setError(
        (err as Error).name === "AbortError"
          ? "The server is taking too long to respond. Please try again in a moment."
          : "We couldn't reach the server. Check your connection and try again.",
      );
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(timeout);
      setSlow(false);
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" ref={ref} className="relative py-10">
      <motion.div style={{ clipPath: clip }} className="relative overflow-hidden bg-primary py-20 md:py-28 text-ink md:py-36">
        <motion.div style={{ rotate: wheelRot }} className="pointer-events-none absolute -left-24 top-10 hidden w-72 md:block md:w-96">
          <Image src="/images/wheel.webp" alt="" width={716} height={492} />
        </motion.div>
        <motion.div style={{ y: boxY }} className="pointer-events-none absolute -right-10 bottom-10 hidden w-48 md:block md:w-72">
          <Image src="/images/box.webp" alt="" width={560} height={492} className="rotate-12" />
        </motion.div>

        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-bold tracking-widest text-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> EARLY ACCESS • 300+ WAITING
          </span>
          <h2 className="mt-8 font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.88]">
            Be first <br /> on the road.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg font-medium text-ink/70">
            Join the waitlist, pick your zone, and we&apos;ll unlock your account first. Early users get{" "}
            <b className="text-ink">3 free rides + free parcel delivery.</b>
          </p>

          <div className="mx-auto mt-10 max-w-xl">
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                  transition={{ duration: 0.4 }}
                  className="rounded-[28px] bg-ink p-2 shadow-2xl shadow-ink/30"
                  noValidate
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="w-full rounded-2xl bg-white/10 px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <p className="px-2 pb-1 pt-3 text-left text-[11px] font-bold uppercase tracking-wider text-white/40">Your LGA in Aba</p>
                  <div className="flex flex-wrap gap-1.5 px-1 pb-1">
                    {lgas.map((l) => (
                      <button
                        type="button"
                        key={l}
                        onClick={() => {
                          setLga(l);
                          if (error.startsWith("Pick your LGA")) setError("");
                        }}
                        aria-pressed={lga === l}
                        className={`relative rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${lga === l ? "text-ink" : "text-white/60 hover:text-white"}`}
                      >
                        {lga === l && <motion.span layoutId="lga-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                        <span className="relative">{l}</span>
                      </button>
                    ))}
                  </div>
                  <Magnetic strength={0.15} className="mt-2 block w-full">
                    <button disabled={loading} className="group relative w-full overflow-hidden rounded-2xl bg-primary py-4 font-bold text-ink disabled:opacity-80">
                      <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
                      <span className="relative inline-flex items-center gap-2">
                        {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />}
                        {loading ? (slow ? "Waking up the server…" : "Joining…") : "Join Waitlist in Aba →"}
                      </span>
                    </button>
                  </Magnetic>
                  {error && (
                    <p role="alert" className="px-3 pb-2 pt-3 text-left text-sm text-red-400">
                      {error}
                    </p>
                  )}
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, ease }}
                  className="relative rounded-[28px] bg-ink p-10 text-white"
                >
                  {Array.from({ length: 18 }).map((_, i) => (
                    <motion.span
                      key={i}
                      className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-sm"
                      style={{ background: i % 2 ? "#ffe101" : "#fff" }}
                      initial={{ x: 0, y: 0, opacity: 1 }}
                      animate={{ x: Math.cos((i / 18) * Math.PI * 2) * 220, y: Math.sin((i / 18) * Math.PI * 2) * 140, opacity: 0, rotate: 360 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  ))}
                  <div className="font-display text-4xl font-extrabold">{already ? "You're already in! 👋" : "You're on the list! 🎉"}</div>
                  <p className="mt-3 text-white/60">
                    {already
                      ? `${email.trim()} is already on the waitlist. We'll email you as soon as Booki launches in ${lga}.`
                      : `We'll email ${email.trim()} as soon as Booki unlocks in ${lga}.`}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
