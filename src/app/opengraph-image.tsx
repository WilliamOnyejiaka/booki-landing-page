import { ImageResponse } from "next/og";
import { Toggle } from "@/components/og/Toggle";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — book rides, deliveries and bus seats in Aba and across Nigeria`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: SITE.themeColor,
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Toggle width={120} color={SITE.brandColor} />
          <div style={{ fontSize: 48, fontWeight: 800 }}>{SITE.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Ride. Deliver. Travel.</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: SITE.brandColor }}>
            All in one app.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "rgba(255,255,255,0.6)" }}>
          <span>Aba · Port Harcourt · Owerri · Enugu · Uyo</span>
          <span>bookirides.com</span>
        </div>
      </div>
    ),
    size,
  );
}
