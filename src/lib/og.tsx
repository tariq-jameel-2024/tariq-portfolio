import type { ReactElement } from "react";

export const OG_SIZE = { width: 1200, height: 630 } as const;

type OgCardProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

// Built with plain divs/inline styles so next/og (Satori) can render it without
// extra fonts or network dependencies at build/runtime.
export function buildOgCard({
  eyebrow,
  title,
  subtitle,
}: OgCardProps): ReactElement {
  const titleSize = title.length > 34 ? 68 : title.length > 22 ? 82 : 96;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background:
          "linear-gradient(135deg, #050505 0%, #0b0b0d 58%, #14140d 100%)",
        color: "#f4f4f5",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-160px",
          right: "-120px",
          width: "520px",
          height: "520px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(163,230,53,0.22) 0%, rgba(163,230,53,0) 70%)",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "24px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#a3e635",
        }}
      >
        <span>Tariq Jameel</span>
        <span style={{ color: "#9ca3af", fontSize: "20px", letterSpacing: "0.04em" }}>
          tariqjameel.xsypher.com
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        {eyebrow ? (
          <div
            style={{
              fontSize: "22px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#a3e635",
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <div
          style={{
            fontSize: `${titleSize}px`,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.32,
              color: "#a1a1aa",
              maxWidth: "980px",
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
          fontSize: "24px",
          color: "#d4d4d8",
        }}
      >
        <span
          style={{
            display: "flex",
            width: "52px",
            height: "5px",
            borderRadius: "9999px",
            background: "#a3e635",
          }}
        />
        <span>
          Computer Engineer &amp; Full-Stack Software Developer · Peshawar,
          Pakistan
        </span>
      </div>
    </div>
  );
}
