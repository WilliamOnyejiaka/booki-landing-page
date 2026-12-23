/** The Booki "toggle" mark drawn with plain flexbox, for use inside `ImageResponse`. */
export function Toggle({ width, color = "#ffe101", knob = "#000" }: { width: number; color?: string; knob?: string }) {
  const height = width * 0.47;
  const dot = height * 0.56;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: height,
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        paddingRight: (height - dot) / 2,
      }}
    >
      <div style={{ width: dot, height: dot, borderRadius: dot, background: knob }} />
    </div>
  );
}
