"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CheckCheck, MessageCircle, PenLine, Send } from "lucide-react";
import { HOURS, socials, WHATSAPP } from "@/lib/content";
import { ease, Reveal, SplitText } from "../motion";

const steps = [
  { icon: PenLine, title: "Write to us", text: "Pick a topic and tell us what you need — a ride, a delivery, a seat or driving with Booki." },
  { icon: MessageCircle, title: "It opens in WhatsApp", text: "Your message arrives ready to send, so the conversation stays on your phone." },
  { icon: CheckCheck, title: "We reply", text: `A real person on the team gets back to you — fastest during ${HOURS}.` },
];

const topics = ["Ride", "Delivery", "Seat reservation", "Become a driver", "Other"];

function Field({
  label,
  value,
  onChange,
  type = "text",
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  textarea?: boolean;
}) {
  const [focus, setFocus] = useState(false);
  const up = focus || value.length > 0;
  const common = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onChange(e.target.value),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    "aria-label": label,
    className: "w-full resize-none bg-transparent px-5 pb-3 pt-7 text-white focus:outline-none",
  };
  return (
    <div className={`relative rounded-2xl border bg-white/[0.04] transition-colors ${focus ? "border-primary/60" : "border-white/10"}`}>
      <motion.span
        className="pointer-events-none absolute left-5 origin-left font-medium"
        animate={{ top: up ? 10 : textarea ? 18 : 18, scale: up ? 0.72 : 1, color: up ? "#ffe101" : "rgba(255,255,255,0.45)" }}
        transition={{ duration: 0.2 }}
      >
        {label}
      </motion.span>
      {textarea ? <textarea rows={5} {...common} /> : <input type={type} {...common} />}
      <motion.span className="absolute bottom-0 left-4 right-4 h-px origin-left bg-primary" animate={{ scaleX: focus ? 1 : 0 }} />
    </div>
  );
}

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return setError("Please add your name and a message.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email address.");
    setError("");
    // No backend on the site: hand the message to WhatsApp, ready to send to the Booki team.
    const text = `Hi Booki, I'm ${name}${email ? ` (${email})` : ""}.\nTopic: ${topic}\n\n${message}`;
    window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <section className="relative py-16 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="font-display text-xs font-bold tracking-[0.3em] text-primary">SEND A MESSAGE</span>
          <h2 className="mt-5 font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold leading-[0.95]">
            <SplitText text="Let's keep" /> <SplitText text="you moving." className="text-primary" delay={0.15} />
          </h2>
          <Reveal delay={0.1} className="mt-5 max-w-md text-base text-white/55 md:text-lg">
            Prefer to write? Here&apos;s what happens when you send us a message.
          </Reveal>

          <ol className="relative mt-10 space-y-7">
            <span className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-primary via-primary/30 to-transparent" aria-hidden />
            {steps.map((st, i) => (
              <motion.li
                key={st.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7, ease }}
                className="relative flex gap-5"
              >
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ink-2 text-primary">
                  <st.icon size={20} />
                </span>
                <span className="pt-1">
                  <span className="block font-display text-lg font-extrabold">
                    <span className="mr-2 text-white/30">0{i + 1}</span>
                    {st.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/55">{st.text}</span>
                </span>
              </motion.li>
            ))}
          </ol>

          <Reveal delay={0.2} className="mt-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Follow Booki</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-ink">
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 p-5 sm:p-7 md:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} className="relative space-y-4">
                  <h3 className="font-display text-3xl font-extrabold">Get in Touch</h3>
                  <p className="text-white/55">Have questions or need support? We&apos;d love to hear from you.</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name" value={name} onChange={setName} />
                    <Field label="Email address" type="email" value={email} onChange={setEmail} />
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white/40">What&apos;s it about?</p>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setTopic(t)}
                          className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${topic === t ? "text-ink" : "text-white/60 hover:text-white"}`}
                        >
                          {topic === t && <motion.span layoutId="topic-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                          <span className="relative">{t}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <Field label="Your message" value={message} onChange={setMessage} textarea />
                  {error && <p className="text-sm text-red-400">{error}</p>}
                  <button className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-primary py-4 font-bold text-ink">
                    <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
                    <span className="relative">Send Message</span>
                    <Send size={18} className="relative transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </button>
                  <p className="text-center text-xs text-white/35">Your message opens in WhatsApp, ready to send to our team.</p>
                </motion.form>
              ) : (
                <motion.div key="sent" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} className="relative py-16 text-center">
                  <motion.div
                    initial={{ x: -120, y: 60, rotate: -20, opacity: 0 }}
                    animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 90, damping: 12 }}
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-ink"
                  >
                    <Send size={34} />
                  </motion.div>
                  <h3 className="mt-8 font-display text-3xl font-extrabold">Almost there!</h3>
                  <p className="mx-auto mt-3 max-w-sm text-white/60">Hit send in WhatsApp and we&apos;ll get back to you promptly. Thank you for choosing Booki!</p>
                  <button onClick={() => setSent(false)} className="mt-8 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                    Write another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
