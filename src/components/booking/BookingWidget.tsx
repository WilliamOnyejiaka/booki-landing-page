"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowUpDown, Bus, CalendarDays, Car, Package, Users } from "lucide-react";
import { abaPlaces, cities } from "@/lib/content";
import LocationInput from "./LocationInput";
import RouteModal from "./RouteModal";

export const serviceTabs = [
  { key: "ride", label: "Ride", icon: Car, from: "Pickup Location", to: "Drop-off Location", cta: "Find a driver" },
  { key: "delivery", label: "Delivery", icon: Package, from: "Pickup Location", to: "Drop-off Location", cta: "Send package" },
  { key: "ticket", label: "Book Ticket", icon: Bus, from: "Departure Location", to: "Arrival Destination", cta: "Find seats" },
] as const;

export type ServiceKey = (typeof serviceTabs)[number]["key"];

export default function BookingWidget({ service, onService }: { service: ServiceKey; onService: (s: ServiceKey) => void }) {
  const tab = serviceTabs.find((t) => t.key === service)!;
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [size, setSize] = useState("Small");
  const [seats, setSeats] = useState(1);
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [swapSpin, setSwapSpin] = useState(0);

  const options = service === "ticket" ? cities : abaPlaces;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!from.trim() || !to.trim()) return setError(`Add a ${tab.from.toLowerCase()} and ${tab.to.toLowerCase()} to continue.`);
    setError("");
    setOpen(true);
  };

  return (
    <>
      <div className="relative rounded-[28px] p-px shadow-[0_40px_100px_rgba(0,0,0,0.7)]">
      {/* rotating conic border glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] bg-white/10">
        <div className="absolute left-1/2 top-1/2 aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_70%,#ffe101_80%,transparent_90%)]" />
      </div>
      <form onSubmit={submit} className="relative rounded-[27px] bg-ink/95 p-4 backdrop-blur-2xl md:p-5">

        <div className="relative grid grid-cols-3 gap-1 rounded-2xl bg-white/5 p-1">
          {serviceTabs.map((t) => (
            <button
              type="button"
              key={t.key}
              onClick={() => {
                onService(t.key);
                setFrom("");
                setTo("");
                setError("");
              }}
              className={`relative z-10 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                service === t.key ? "text-ink" : "text-white/60 hover:text-white"
              }`}
            >
              {service === t.key && (
                <motion.span layoutId="booking-pill" className="absolute inset-0 -z-10 rounded-xl bg-primary" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={service}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
            transition={{ duration: 0.3 }}
            className="relative mt-3 space-y-2"
          >
            <div className="relative space-y-2">
              <LocationInput label={tab.from} hint={service === "ticket" ? "e.g. Aba" : "Type 3+ letters to search Aba…"} value={from} onChange={setFrom} options={options} variant="from" gps={service !== "ticket"} />
              <LocationInput label={tab.to} hint={service === "ticket" ? "e.g. Port Harcourt" : "Type 3+ letters to search Aba…"} value={to} onChange={setTo} options={options} variant="to" />
              <motion.button
                type="button"
                aria-label="Swap locations"
                animate={{ rotate: swapSpin }}
                onClick={() => {
                  setFrom(to);
                  setTo(from);
                  setSwapSpin((r) => r + 180);
                }}
                className="absolute right-14 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-ink-2 text-white/70 hover:text-primary"
              >
                <ArrowUpDown size={14} />
              </motion.button>
            </div>

            {service === "delivery" && (
              <div className="flex gap-2">
                {["Small", "Medium", "Large"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`relative flex-1 rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                      size === s ? "border-primary text-primary" : "border-white/10 text-white/50 hover:text-white"
                    }`}
                  >
                    {s} parcel
                  </button>
                ))}
              </div>
            )}

            {service === "ticket" && (
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm">
                  <CalendarDays size={16} className="text-primary" />
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Travel date" className="w-full bg-transparent text-white/80 [color-scheme:dark] focus:outline-none" />
                </label>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm">
                  <Users size={16} className="text-primary" />
                  <button type="button" onClick={() => setSeats((n) => Math.max(1, n - 1))} className="h-7 w-7 rounded-full bg-white/10" aria-label="Fewer seats">
                    −
                  </button>
                  <motion.span key={seats} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-4 text-center font-bold tabular-nums">
                    {seats}
                  </motion.span>
                  <button type="button" onClick={() => setSeats((n) => Math.min(8, n + 1))} className="h-7 w-7 rounded-full bg-white/10" aria-label="More seats">
                    +
                  </button>
                </div>
              </div>
            )}

            <button type="submit" className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl bg-primary px-5 py-4 text-sm font-bold text-ink transition-transform active:scale-[0.98]">
              <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">{tab.cta}</span>
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-ink text-primary transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
            </button>
            {error && <p className="px-1 text-xs text-red-400">{error}</p>}
          </motion.div>
        </AnimatePresence>
      </form>
      </div>

      <RouteModal
        open={open}
        onClose={() => setOpen(false)}
        from={from}
        to={to}
        service={service === "ticket" ? `${seats} seat${seats > 1 ? "s" : ""}${date ? ` · ${date}` : ""}` : service === "delivery" ? `${size} parcel` : "Ride"}
      />
    </>
  );
}
