import { ImageResponse } from "next/og";
import { Toggle } from "@/components/og/Toggle";
import { SITE } from "@/lib/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so the background stays square
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: SITE.themeColor }}>
        <Toggle width={136} color={SITE.brandColor} />
      </div>
    ),
    size,
  );
}
