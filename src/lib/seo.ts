import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const SITE_NAME = "Tariq Jameel";

export const HOME_TITLE =
  "Tariq Jameel — Computer Engineer | Full-Stack Software Developer";

// Required verbatim homepage description (153 chars, within the 140–160 range).
export const HOME_DESCRIPTION =
  "Computer Engineer & Full-Stack Developer in Peshawar, Pakistan. I build secure web apps, Linux/AI security systems and automation. Co-Founder at xSypher.";

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: "Tariq Jameel — Computer Engineer & Full-Stack Software Developer",
} as const;

export const DEFAULT_TWITTER_IMAGE = "/twitter-image";

type PageMetadataOptions = {
  title: string;
  description: string;
  /** Root-relative path used for the self-referencing canonical and og:url. */
  path: string;
  type?: "website" | "profile";
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  /** Defaults to the image URL for project pages, or /twitter-image for static pages. */
  twitterImage?: string;
};

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  twitterImage,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl =
    normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  const ogImage = {
    url: image?.url ?? DEFAULT_OG_IMAGE.url,
    width: image?.width ?? OG_IMAGE_WIDTH,
    height: image?.height ?? OG_IMAGE_HEIGHT,
    alt: image?.alt ?? DEFAULT_OG_IMAGE.alt,
  };
  const twitterImageUrl =
    twitterImage ?? (image ? ogImage.url : DEFAULT_TWITTER_IMAGE);

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type,
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: twitterImageUrl,
          alt: ogImage.alt,
        },
      ],
    },
  };
}

/** Serializes JSON-LD safely for inline <script> tags. */
export function stringifyJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
