// Single source of truth for top-level routes (desktop navbar, mobile drawer,
// footer navigation and sitemap ordering).
export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;
