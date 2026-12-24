import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AiAssistant from "@/components/AiAssistant";
import SiteEffects from "@/components/SiteEffects";
import { SITE_URL } from "@/lib/site";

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
  title: "Tariq Jameel — Software Developer & Computer Engineer Portfolio",
  description:
    "Tariq Jameel is a Full-Stack & Python Developer and Computer Engineer, Co-Founder of xSypher, building React, Next.js, FastAPI, and Three.js experiences.",
  authors: [{ name: "Tariq Jameel" }],
  creator: "Tariq Jameel",
  alternates: {
    canonical: "/",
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
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    title: "Tariq Jameel — Full-Stack & Python Developer",
    description:
      "Tariq Jameel is a Full-Stack & Python Developer and Computer Engineer, Co-Founder of xSypher, building React, Next.js, FastAPI, and Three.js experiences.",
    siteName: "Tariq Jameel",
    url: SITE_URL,
    images: [
      {
        url: "/assets/images/project-lifecare.jpg",
        alt: "LifeCare Academy project preview in the Tariq Jameel portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tariq Jameel — Full-Stack & Python Developer",
    description:
      "Tariq Jameel is a Full-Stack & Python Developer and Computer Engineer, Co-Founder of xSypher, building React, Next.js, FastAPI, and Three.js experiences.",
    images: ["/assets/images/project-lifecare.jpg"],
  },
};

// Person + WebSite structured data built only from facts already on the site.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Tariq Jameel",
      url: SITE_URL,
      jobTitle: "Software Developer & Computer Engineer",
      email: "mailto:jameeltariq014@gmail.com",
      sameAs: [
        "https://github.com/tariq-jameel-2024",
        "https://www.linkedin.com/in/tariq-jameel-dev",
        "https://xsypher.com",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Tariq Jameel",
      alternateName: "Tariq Jameel Portfolio",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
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
// routes. Preserved from the original index.html, scoped to the home route.
const legacyHashScript = `(function () {
  var legacyPages = {
    "#about": "/about",
    "#services": "/services",
    "#projects": "/projects",
    "#experience": "/experience",
    "#contact": "/contact",
  };
  if (window.location.pathname === "/" || window.location.pathname === "/index.html") {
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
      className={`dark scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: legacyHashScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="antialiased selection:bg-lime-400 selection:text-black">
        {/* Ambient Mouse Spotlight */}
        <div id="cursorGlow" aria-hidden="true" />
        <Navbar />
        <AiAssistant />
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
