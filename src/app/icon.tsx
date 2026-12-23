import { ImageResponse } from "next/og";
import { Toggle } from "@/components/og/Toggle";
import { SITE } from "@/lib/site";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: SITE.themeColor, borderRadius: 112 }}>
        <Toggle width={380} color={SITE.brandColor} />
      </div>
    ),
    size,
  );
}
