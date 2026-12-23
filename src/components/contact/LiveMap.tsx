"use client";

import "leaflet/dist/leaflet.css";
import type { Circle, LeafletMouseEvent, Map as LMap, Marker, Polyline } from "leaflet";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Building2, Loader2, LocateFixed, MapPin, Minus, Navigation, Plus } from "lucide-react";
import { ADDRESS, HOURS } from "@/lib/content";
import { Eyebrow, Reveal, SplitText } from "../motion";

/** Booki office, Aba (approximate) */
const HQ: [number, number] = [5.1066, 7.3667];

type Status = "idle" | "asking" | "live" | "manual" | "denied" | "unavailable" | "timeout" | "unsupported";
type Pos = { lat: number; lng: number; acc?: number };

const messages: Record<Status, string> = {
  idle: "Share your location to see how far you are from us.",
  asking: "Finding you… allow location access if your browser asks.",
  live: "Your live location — it updates as you move.",
  manual: "Pin dropped. Tap anywhere on the map to move it.",
  denied: "Location access is blocked. Allow it from the location icon in your address bar, then try again — or tap the map to drop a pin.",
  unavailable: "Your device couldn't work out where you are. Turn on location services in your system settings, or tap the map to drop a pin.",
  timeout: "Finding you took too long. Try again, or tap the map to drop a pin.",
  unsupported: "This browser can't share location. Tap the map to drop a pin instead.",
};

function km(a: [number, number], b: [number, number]) {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos((a[0] * Math.PI) / 180) * Math.cos((b[0] * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const hqIcon = `<div class="booki-hq"><span class="booki-hq-pill"><span></span></span><span class="booki-hq-label">Booki HQ</span></div>`;
const meIcon = `<div class="booki-me"><span class="booki-me-ring"></span><span class="booki-me-dot"></span></div>`;

export default function LiveMap() {
  const el = useRef<HTMLDivElement>(null);
  const lib = useRef<typeof import("leaflet") | null>(null);
  const map = useRef<LMap | null>(null);
  const me = useRef<{ marker: Marker; circle: Circle; line: Polyline } | null>(null);
  const watchId = useRef<number | null>(null);
  const framed = useRef(false);
  const statusRef = useRef<Status>("idle");
  const [status, setStatusState] = useState<Status>("idle");
  const [pos, setPos] = useState<Pos | null>(null);

  const setStatus = (s: Status) => {
    statusRef.current = s;
    setStatusState(s);
  };

  /** draw / move "you" with its accuracy circle and the line to HQ */
  const place = useCallback((p: Pos) => {
    const L = lib.current;
    const m = map.current;
    if (!L || !m) return;
    const ll: [number, number] = [p.lat, p.lng];
    if (!me.current) {
      me.current = {
        circle: L.circle(ll, { radius: p.acc ?? 0, color: "#ffe101", weight: 1, fillColor: "#ffe101", fillOpacity: 0.08 }).addTo(m),
        line: L.polyline([ll, HQ], { color: "#ffe101", weight: 3, opacity: 0.85, dashArray: "2 10", lineCap: "round" }).addTo(m),
        marker: L.marker(ll, { icon: L.divIcon({ html: meIcon, className: "", iconSize: [28, 28], iconAnchor: [14, 14] }), zIndexOffset: 1000 }).addTo(m),
      };
    } else {
      me.current.marker.setLatLng(ll);
      me.current.circle.setLatLng(ll).setRadius(p.acc ?? 0);
      me.current.line.setLatLngs([ll, HQ]);
    }
    if (!framed.current) {
      framed.current = true;
      m.flyToBounds(L.latLngBounds([ll, HQ]), { padding: [80, 80], maxZoom: 16, duration: 1.4 });
    }
    setPos(p);
  }, []);

  const startWatching = useCallback(() => {
    if (watchId.current !== null) return;
    watchId.current = navigator.geolocation.watchPosition(
      (g) => place({ lat: g.coords.latitude, lng: g.coords.longitude, acc: g.coords.accuracy }),
      () => {},
      { enableHighAccuracy: true, maximumAge: 5000 },
    );
  }, [place]);

  const locate = useCallback(() => {
    if (!("geolocation" in navigator)) return setStatus("unsupported");
    setStatus("asking");
    framed.current = false;
    // quick, low-accuracy fix first (works on desktops via Wi-Fi), then keep refining live
    navigator.geolocation.getCurrentPosition(
      (g) => {
        place({ lat: g.coords.latitude, lng: g.coords.longitude, acc: g.coords.accuracy });
        setStatus("live");
        startWatching();
      },
      (err) => setStatus(err.code === err.PERMISSION_DENIED ? "denied" : err.code === err.TIMEOUT ? "timeout" : "unavailable"),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 },
    );
  }, [place, startWatching]);

  // create the map
  useEffect(() => {
    let cancelled = false;
    import("leaflet").then((L) => {
      if (cancelled || !el.current || map.current) return;
      lib.current = L;
      const m = L.map(el.current, {
        center: HQ,
        zoom: 14,
        zoomControl: false,
        scrollWheelZoom: false, // don't hijack page scrolling
        dragging: !L.Browser.mobile, // one finger scrolls the page on phones; pinch to move/zoom
        attributionControl: true,
      });
      // standard OpenStreetMap tiles (no key needed), darkened with a CSS filter on the tile layer
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(m);
      L.marker(HQ, { icon: L.divIcon({ html: hqIcon, className: "", iconSize: [120, 48], iconAnchor: [22, 24] }) }).addTo(m);
      m.on("click", (e: LeafletMouseEvent) => {
        if (statusRef.current === "live" || statusRef.current === "asking") return;
        framed.current = statusRef.current === "manual";
        place({ lat: e.latlng.lat, lng: e.latlng.lng });
        setStatus("manual");
      });
      m.on("focus", () => m.scrollWheelZoom.enable());
      m.on("blur", () => m.scrollWheelZoom.disable());
      map.current = m;

      // if location was already allowed, show it straight away
      navigator.permissions
        ?.query({ name: "geolocation" as PermissionName })
        .then((p) => p.state === "granted" && !cancelled && locate())
        .catch(() => {});
    });
    return () => {
      cancelled = true;
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
      map.current?.remove();
      map.current = null;
      me.current = null;
    };
  }, [locate, place]);

  const distance = pos ? km([pos.lat, pos.lng], HQ) : null;
  const badge =
    status === "live"
      ? ["LIVE", "bg-green-500/15 text-green-400"]
      : status === "manual"
        ? ["PINNED", "bg-primary/15 text-primary"]
        : status === "asking"
          ? ["LOCATING", "bg-primary/15 text-primary"]
          : ["LOCATION OFF", "bg-white/10 text-white/60"];

  const act = (key: "in" | "out" | "hq" | "me") => {
    const m = map.current;
    if (!m) return;
    if (key === "in") m.zoomIn();
    else if (key === "out") m.zoomOut();
    else if (key === "hq") m.flyTo(HQ, 16, { duration: 1 });
    else if (pos && statusRef.current === "live") m.flyTo([pos.lat, pos.lng], 16, { duration: 1 });
    else locate();
  };
  const controls = [
    { key: "in", icon: Plus, label: "Zoom in" },
    { key: "out", icon: Minus, label: "Zoom out" },
    { key: "hq", icon: Building2, label: "Show Booki HQ" },
    { key: "me", icon: LocateFixed, label: "Show my location" },
  ] as const;

  return (
    <section id="map" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Eyebrow>Find us</Eyebrow>
            </Reveal>
            <h2 className="mt-5 font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold leading-[0.95]">
              <SplitText text="You, us," /> <SplitText text="and the way between." className="text-primary" delay={0.15} />
            </h2>
          </div>
          <Reveal delay={0.1} className="max-w-sm text-white/55">
            Share your location to see where you are, how far you are from our office, and get directions.
          </Reveal>
        </div>

        <motion.div
          initial={{ clipPath: "inset(12% 6% 12% 6% round 40px)", opacity: 0 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 overflow-hidden rounded-[28px] border border-white/10 bg-ink-2"
        >
          <div ref={el} className="booki-map h-[440px] w-full md:h-[600px]" aria-label="Map showing Booki HQ and your location" />

          {/* controls */}
          <div className="absolute right-3 top-3 z-[500] flex flex-col gap-2 md:right-4 md:top-4" aria-label="Map controls">
            {controls.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => act(c.key)}
                title={c.label}
                aria-label={c.label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-ink/85 backdrop-blur transition-colors hover:bg-primary hover:text-ink"
              >
                <c.icon size={18} />
              </button>
            ))}
          </div>

          {/* info panel: floats on desktop, sits under the map on phones */}
          <div className="relative z-[500] border-t border-white/10 bg-ink-2 p-5 md:absolute md:bottom-5 md:left-5 md:w-[380px] md:rounded-2xl md:border md:bg-ink/85 md:backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-bold tracking-[0.25em] text-primary">BOOKI LIVE MAP</span>
              <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider ${badge[1]}`}>
                {status === "live" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />}
                {badge[0]}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={status} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                {distance !== null && (status === "live" || status === "manual") ? (
                  <p className="mt-3 font-display text-3xl font-extrabold">
                    {distance < 1 ? `${Math.round(distance * 1000)} m` : `${distance.toFixed(distance < 10 ? 1 : 0)} km`}
                    <span className="ml-2 font-body text-sm font-medium text-white/55">from Booki HQ</span>
                  </p>
                ) : null}
                <p className="mt-2 text-sm leading-relaxed text-white/65">{messages[status]}</p>
                {status === "live" && pos?.acc ? <p className="mt-1 text-xs text-white/40">Accurate to about {Math.round(pos.acc)} m</p> : null}
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex flex-wrap gap-2">
              {status !== "live" && (
                <button
                  type="button"
                  onClick={locate}
                  disabled={status === "asking"}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-ink transition-transform hover:scale-105 disabled:opacity-70"
                >
                  {status === "asking" ? <Loader2 size={15} className="animate-spin" /> : <LocateFixed size={15} />}
                  {status === "idle" ? "Show my location" : "Try again"}
                </button>
              )}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${HQ[0]},${HQ[1]}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                <Navigation size={15} /> Directions
              </a>
            </div>

            <div className="mt-4 flex items-start gap-2 border-t border-white/10 pt-4 text-xs text-white/50">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              <span>
                {ADDRESS} · {HOURS}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
