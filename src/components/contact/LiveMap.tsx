"use client";

import { importLibrary, setOptions } from "@googlemaps/js-api-loader";
import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, LocateFixed } from "lucide-react";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
/** DEMO_MAP_ID is for testing; set your own Map ID for production */
const MAP_ID = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID ?? "DEMO_MAP_ID";
let configured = false;

type Status = "idle" | "asking" | "live" | "denied" | "unavailable" | "unsupported" | "maperror";

const messages: Record<Status, string> = {
  idle: "See where you are on the map.",
  asking: "Finding you… allow location access if your browser asks.",
  live: "You are here",
  denied: "Location is blocked. Allow it from your address bar, then try again.",
  unavailable: "We couldn’t find you. Check that location is turned on, then try again.",
  unsupported: "This browser can’t share your location.",
  maperror: "The map couldn’t load. Refresh the page to try again.",
};

export default function LiveMap() {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const me = useRef<{ marker: google.maps.marker.AdvancedMarkerElement; circle: google.maps.Circle } | null>(null);
  const watchId = useRef<number | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  const place = useCallback((g: GeolocationPosition) => {
    const m = map.current;
    if (!m) return;
    const ll = { lat: g.coords.latitude, lng: g.coords.longitude };
    if (!me.current) {
      const dot = document.createElement("div");
      dot.innerHTML = `<div class="booki-me"><span class="booki-me-ring"></span><span class="booki-me-dot"></span></div>`;
      dot.style.transform = "translateY(50%)";
      me.current = {
        marker: new google.maps.marker.AdvancedMarkerElement({ map: m, position: ll, content: dot }),
        circle: new google.maps.Circle({ map: m, center: ll, radius: g.coords.accuracy, strokeColor: "#ffe101", strokeWeight: 1, fillColor: "#ffe101", fillOpacity: 0.08, clickable: false }),
      };
      m.setCenter(ll);
      m.setZoom(16);
    } else {
      me.current.marker.position = ll;
      me.current.circle.setCenter(ll);
      me.current.circle.setRadius(g.coords.accuracy);
    }
    setAccuracy(g.coords.accuracy);
    setStatus("live");
  }, []);

  const locate = useCallback(() => {
    if (!("geolocation" in navigator)) return setStatus("unsupported");
    if (me.current) {
      map.current?.panTo(me.current.marker.position!);
      map.current?.setZoom(16);
      return;
    }
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    setStatus("asking");
    watchId.current = navigator.geolocation.watchPosition(
      place,
      (err) => {
        // after a first fix, ignore brief signal drops
        if (err.code === err.PERMISSION_DENIED) setStatus("denied");
        else if (!me.current) setStatus("unavailable");
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 },
    );
  }, [place]);

  useEffect(() => {
    let cancelled = false;
    (window as Window & { gm_authFailure?: () => void }).gm_authFailure = () => setStatus("maperror");
    if (!configured) {
      setOptions({ key: API_KEY, v: "weekly" });
      configured = true;
    }
    Promise.all([importLibrary("maps"), importLibrary("marker")])
      .then(([{ Map }]) => {
        if (cancelled || !el.current || map.current) return;
        map.current = new Map(el.current, {
          center: { lat: 9.08, lng: 8.68 }, // Nigeria, until we know where the visitor is
          zoom: 6,
          mapId: MAP_ID,
          colorScheme: "DARK",
          disableDefaultUI: true,
          zoomControl: true,
          gestureHandling: "cooperative",
        });
        setReady(true);
        // if location was already allowed, show it straight away
        navigator.permissions
          ?.query({ name: "geolocation" })
          .then((p) => p.state === "granted" && !cancelled && locate())
          .catch(() => {});
      })
      .catch(() => setStatus("maperror"));
    return () => {
      cancelled = true;
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    };
  }, [locate]);

  return (
    <section id="map" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2">
          <div ref={el} className="h-[440px] w-full md:h-[600px]" aria-label="Map showing your location" />
          <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-ink/90 p-3 pl-4 backdrop-blur md:right-auto md:max-w-md">
            <p className="text-sm font-semibold" role="status">
              {messages[status]}
              {status === "live" && accuracy !== null && (
                <span className="block text-xs font-normal text-white/50">Accurate to about {Math.round(accuracy)} m</span>
              )}
            </p>
            {status !== "maperror" && status !== "unsupported" && (
              <button
                type="button"
                onClick={locate}
                disabled={!ready || status === "asking"}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-ink disabled:opacity-60"
              >
                {status === "asking" ? <Loader2 size={15} className="animate-spin" /> : <LocateFixed size={15} />}
                {status === "live" ? "Recentre" : "Show my location"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}