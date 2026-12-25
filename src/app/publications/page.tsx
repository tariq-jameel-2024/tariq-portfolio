import type { Metadata } from "next";
import Publications from "@/components/Publications";
import { PUBLICATIONS } from "@/lib/publications";

const latestCover = PUBLICATIONS[0]?.image;

export const metadata: Metadata = {
  title:
    "Publications — Tariq Jameel | Co-Founder & Editor-in-Chief at xSypher",
  description:
    "Authored publications and technical dispatches by Tariq Jameel, Co-Founder & Editor-in-Chief at xSypher — independent technology and security analysis across AI Systems, Cybersecurity, Cloud & Infra, and Hardware & Systems.",
  alternates: { canonical: "/publications" },
  openGraph: {
    type: "website",
    title:
      "Publications — Tariq Jameel | Co-Founder & Editor-in-Chief at xSypher",
    description:
      "Authored publications and technical dispatches by Tariq Jameel, Co-Founder & Editor-in-Chief at xSypher — independent technology and security analysis across AI Systems, Cybersecurity, Cloud & Infra, and Hardware & Systems.",
    url: "/publications",
    siteName: "Tariq Jameel",
    images: latestCover
      ? [{ url: latestCover, alt: PUBLICATIONS[0].title }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Publications — Tariq Jameel | Co-Founder & Editor-in-Chief at xSypher",
    description:
      "Authored publications and technical dispatches by Tariq Jameel, Co-Founder & Editor-in-Chief at xSypher — independent technology and security analysis across AI Systems, Cybersecurity, Cloud & Infra, and Hardware & Systems.",
    images: latestCover ? [latestCover] : undefined,
  },
};

export default function PublicationsPage() {
  return <Publications />;
}
