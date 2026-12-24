"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useMemo, useState } from "react";
import {
  ChevronRight,
  Crosshair,
  Loader2,
  MapPin,
  Navigation,
} from "lucide-react";

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  hint: string;
  variant: "from" | "to";
  gps?: boolean;
  /** open the suggestions above the field (for inputs near the bottom of the screen) */
  dropUp?: boolean;
  compact?: boolean;
  /** white field on a glass bar (hero search) */
  tone?: "dark" | "light";
};

export default function LocationInput({
  label,
  value,
  onChange,
  options,
  hint,
  variant,
  gps,
  dropUp,
  compact,
  tone = "dark",
}: Props) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(0);
  const [locating, setLocating] = useState(false);
  const [gpsError, setGpsError] = useState("");

  const q = value.trim().toLowerCase();
  const results = useMemo(
    () =>
      q.length >= 3
        ? options.filter((o) => o.toLowerCase().includes(q)).slice(0, 6)
        : [],
    [q, options],
  );
  const open = focused && !options.includes(value);

  const pick = (v: string) => {
    onChange(v);
    setFocused(false);
  };

  const useGps = () => {
    if (!navigator.geolocation)
      return setGpsError("Location isn't available in this browser.");
    setLocating(true);
    setGpsError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        onChange(
          `Current location (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`,
        );
      },
      () => {
        setLocating(false);
        setGpsError(
          "We couldn't find your location. Enable location permission, then try again.",
        );
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const Icon = variant === "from" ? Navigation : MapPin;

  const gpsButton = gps && (
    <button
      type="button"
      onClick={useGps}
      title="Use my current location"
      className={
        tone === "light"
          ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/70 transition-all hover:scale-110 hover:bg-ink hover:text-primary"
          : "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary transition-all hover:scale-110 hover:bg-primary hover:text-ink"
      }
    >
      {locating ? (
        <Loader2 size={15} className="animate-spin" />
      ) : (
        <Crosshair size={tone === "light" ? 18 : 15} />
      )}
    </button>
  );

  const field = (
    <input
      id={id}
      value={value}
      autoComplete="off"
      placeholder={hint}
      onChange={(e) => {
        onChange(e.target.value);
        setActive(0);
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setTimeout(() => setFocused(false), 120)}
      onKeyDown={(e) => {
        if (!results.length) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActive((a) => (a + 1) % results.length);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setActive((a) => (a - 1 + results.length) % results.length);
        } else if (e.key === "Enter") {
          e.preventDefault();
          pick(results[active]);
        }
      }}
      className={
        tone === "light"
          ? "w-full truncate bg-transparent text-[15px] font-medium text-ink placeholder:text-ink/75 focus:outline-none"
          : "w-full truncate bg-transparent text-sm font-medium text-white placeholder:text-white/30 focus:outline-none"
      }
    />
  );

  return (
    <div className="relative">
      {tone === "light" ? (
        <div
          className={`flex items-center gap-3 rounded-xl bg-[rgba(255,255,255,0.94)] px-4 py-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.12)] ring-2 transition-all ${
            focused ? "ring-primary" : "ring-transparent hover:bg-[#ffffff]"
          }`}
        >
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${variant === "from" ? "bg-[#ffe101] ring-2 ring-[#ffe101]/30" : "bg-[#0a0a0a]"}`}
          />
          <div className="min-w-0 flex-1">
            <label
              htmlFor={id}
              className="block text-[10px] font-medium text-ink/45"
            >
              {label}
            </label>
            {field}
          </div>
          {gpsButton || (
            <ChevronRight size={18} className="shrink-0 text-ink/70" />
          )}
        </div>
      ) : (
        <div
          className={`flex items-center gap-3 transition-colors ${
            compact
              ? `rounded-full px-4 py-2.5 ${focused ? "bg-white/[0.08]" : "hover:bg-white/[0.05]"}`
              : `rounded-2xl border bg-white/[0.04] px-4 py-3 ${focused ? "border-primary/60 bg-white/[0.07]" : "border-white/10"}`
          }`}
        >
          <Icon
            size={17}
            className={
              variant === "from"
                ? "shrink-0 text-primary"
                : "shrink-0 text-white"
            }
          />
          <div className="min-w-0 flex-1">
            <label
              htmlFor={id}
              className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/40"
            >
              {label}
            </label>
            {field}
          </div>
          {gpsButton}
        </div>
      )}
      {gpsError && (
        <p className="mt-1.5 px-2 text-xs text-red-400">{gpsError}</p>
      )}

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: dropUp ? 8 : -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: dropUp ? 8 : -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className={`absolute inset-x-0 z-40 ${dropUp ? "bottom-full mb-2" : "top-full mt-2"} min-w-[240px] overflow-hidden rounded-2xl border border-white/10 bg-ink-2/95 p-1.5 shadow-2xl backdrop-blur-xl`}
          >
            {q.length < 3 ? (
              <li className="px-3 py-2.5 text-xs text-white/45">
                Type 3+ letters to search{gps ? " or use GPS" : ""}…
              </li>
            ) : results.length === 0 ? (
              <li className="px-3 py-2.5 text-xs text-white/45">
                No exact match found. Keep typing…
              </li>
            ) : (
              results.map((r, i) => (
                <motion.li
                  key={r}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => pick(r)}
                    onMouseEnter={() => setActive(i)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      i === active ? "bg-primary text-ink" : "text-white/80"
                    }`}
                  >
                    <MapPin size={14} className="shrink-0" /> {r}
                  </button>
                </motion.li>
              ))
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
