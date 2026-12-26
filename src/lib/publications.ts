import rawData from "@/data/xsypher-publications.json";

export type Publication = {
  title: string;
  url: string;
  publishedAt: string;
  description: string;
  image: string;
  category: string;
  section: string;
  readTime: string;
  readMinutes: number;
  author: string;
};

type PublicationsData = {
  source: string;
  author: string;
  publications: Publication[];
};

const data = rawData as PublicationsData;

export const PUBLICATIONS: Publication[] = data.publications;
export const PUBLICATIONS_SOURCE: string = data.source;
export const PUBLICATIONS_AUTHOR: string = data.author;

export const XSYPHER_URL = "https://xsypher.com";
export const XSYPHER_AVATAR =
  "https://res.cloudinary.com/pxbkyfib/image/upload/v1791642543/xsypher/avatars/lkxmzg48vfwszakxl1om.webp";

export const PUBLICATION_FILTERS = [
  { id: "all", label: "All" },
  { id: "ai-systems", label: "AI Systems" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "cloud-infra", label: "Cloud & Infra" },
  { id: "hardware-systems", label: "Hardware & Systems" },
] as const;

export function publicationCategorySlug(category: string): string {
  switch (category) {
    case "AI Systems":
      return "ai-systems";
    case "Cloud & Infra":
      return "cloud-infra";
    case "Hardware & Systems":
      return "hardware-systems";
    case "Cybersecurity":
      return "cybersecurity";
    default:
      return category
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
  }
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatPublicationDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}
