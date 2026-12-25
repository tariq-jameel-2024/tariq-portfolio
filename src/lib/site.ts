// Single source of truth for the public site origin.
// Set NEXT_PUBLIC_SITE_URL in the deployment environment; a trailing slash is
// tolerated and trimmed. Falls back to the production Vercel domain.
const FALLBACK_SITE_URL = "https://tariqjameel-dev.vercel.app";

function normalizeSiteUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  return trimmed.replace(/\/+$/, "");
}

export const SITE_URL: string =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ?? FALLBACK_SITE_URL;
