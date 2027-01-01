import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AiAssistantDeferred from "@/components/AiAssistantDeferred";
import SiteEffects from "@/components/SiteEffects";
import { SITE_URL } from "@/lib/site";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint so a saved light theme never flashes dark (FOUC).
const themeScript = `try {
  if (localStorage.getItem("tariq-portfolio-theme") === "light") {
    document.documentElement.classList.add("light-theme");
  } else {
    document.documentElement.classList.remove("light-theme");
  }
} catch (_) {}`;

// Legacy single-page anchors (#about, #services, ...) now open their dedicated
// routes. Preserved from the original static site, scoped to the home route.
const legacyHashScript = `(function () {
  var legacyPages = {
    "#about": "/about",
    "#services": "/services",
    "#projects": "/projects",
    "#experience": "/experience",
    "#contact": "/contact",
  };
  if (window.location.pathname === "/") {
    var target = legacyPages[window.location.hash];
    if (target) window.location.replace(target);
  }
})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: legacyHashScript }} />
      </head>
      <body className="antialiased selection:bg-lime-400 selection:text-black">
        {/* Ambient Mouse Spotlight */}
        <div id="cursorGlow" aria-hidden="true" />
        <Navbar />
        <AiAssistantDeferred />
        {children}
        <Footer />
        {/* Toast */}
        <div
          id="toast"
          className="fixed top-20 right-5 z-50 px-4 py-3 rounded-xl bg-lime-400 text-black text-xs font-semibold shadow-2xl hidden"
        />
        <SiteEffects />
      </body>
    </html>
  );
}
