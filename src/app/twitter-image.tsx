import { ImageResponse } from "next/og";
import { buildOgCard, OG_SIZE } from "@/lib/og";

export const alt =
  "Tariq Jameel — Computer Engineer & Full-Stack Software Developer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    buildOgCard({
      eyebrow: "Portfolio",
      title: "Tariq Jameel",
      subtitle:
        "Computer Engineer & Full-Stack Software Developer — secure web apps, Linux/AI security systems, and automation.",
    }),
    size,
  );
}
