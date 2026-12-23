"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Bus, Car, ChevronRight, Truck } from "lucide-react";
import { abaPlaces, cities } from "@/lib/content";
import LocationInput from "./LocationInput";
import RouteModal from "./RouteModal";
import type { ServiceKey } from "./BookingWidget";

const tabs = [
  { key: "ride", label: "Ride", icon: Car, from: "Pickup Location", to: "Drop-off Location", fromHint: "Enter Pickup Location", toHint: "Where are you going?", cta: "Book Ride" },
  { key: "delivery", label: "Delivery", icon: Truck, from: "Pickup Location", to: "Drop-off Location", fromHint: "Where should we collect it?", toHint: "Where is it going?", cta: "Send Package" },
  { key: "ticket", label: "Book Ticket", icon: Bus, from: "Departure City", to: "Arrival City", fromHint: "Leaving from", toHint: "Travelling to", cta: "Find Seats" },
] as const;

/** Folder-tab service picker on a frosted glass bar, with white location fields. */
export default function HeroSearch({ service, onService }: { service: ServiceKey; onService: (s: ServiceKey) => void }) {
  const tab = tabs.find((t) => t.key === service)!;
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const options = service === "ticket" ? cities : abaPlaces;

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!from.trim() || !to.trim()) return setError(`Add a ${tab.from.toLowerCase()} and ${tab.to.toLowerCase()} to continue.`);
          setError("");
          setOpen(true);
        }}
      >
        {/* folder tab */}
        <div className="flex w-full rounded-t-2xl bg-[rgba(255,255,255,0.92)] px-2 pt-1 backdrop-blur-xl sm:inline-flex sm:w-auto">
          {tabs.map((t) => {
            const on = t.key === service;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => {
                  onService(t.key);
                  setFrom("");
                  setTo("");
                  setError("");
                }}
                className={`relative flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap px-2 py-3.5 text-xs font-semibold transition-colors sm:flex-none sm:px-6 sm:text-sm ${
                  on ? "text-ink" : "text-ink/40 hover:text-ink/70"
                }`}
              >
                <t.icon size={17} strokeWidth={on ? 2.2 : 1.6} />
                {t.label}
                {on && <motion.span layoutId="hero-search-tab" className="absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              </button>
            );
          })}
        </div>

        {/* glass bar */}
        <div className="flex flex-col gap-3 rounded-2xl rounded-t-none border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.16)] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:rounded-tr-2xl md:flex-row md:items-center md:p-4">
          <div className="min-w-0 md:flex-1">
            <LocationInput tone="light" dropUp label={tab.from} hint={tab.fromHint} value={from} onChange={setFrom} options={options} variant="from" gps={service !== "ticket"} />
          </div>
          <div className="min-w-0 md:flex-1">
            <LocationInput tone="light" dropUp label={tab.to} hint={tab.toHint} value={to} onChange={setTo} options={options} variant="to" />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="group flex h-[54px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1f1f1f] px-7 text-sm font-bold text-[#ffffff] shadow-lg transition-colors hover:bg-[#0a0a0a]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={tab.cta} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.2 }}>
                {tab.cta}
              </motion.span>
            </AnimatePresence>
            <ChevronRight size={17} className="transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>
        <AnimatePresence>
          {error && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 px-1 text-xs font-medium text-[#ffe101]">
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </form>

      <RouteModal open={open} onClose={() => setOpen(false)} from={from} to={to} service={tab.label} />
    </>
  );
}
